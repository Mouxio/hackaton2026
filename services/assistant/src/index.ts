import type { components } from '@hackathon/contracts/assistant';
import { PCC_FIRST, SYSTEM_PROMPT, URGENCY } from './prompt';

type ChatMessage = components['schemas']['ChatMessage'];
type ChatReply = components['schemas']['ChatReply'];
type ApiError = components['schemas']['Error'];

export interface Env {
  OPENROUTER_API_KEY: string;
  NVIDIA_API_KEY: string;
  CHAT_LIMITER: RateLimit;
}

interface Provider {
  name: string;
  url: string;
  model: string;
  secret: 'OPENROUTER_API_KEY' | 'NVIDIA_API_KEY';
  /** Coupe la réflexion du modèle : sinon la latence monte nettement. */
  options: Record<string, unknown>;
}

/** Ordre d'essai (✅ D-42) : OpenRouter gratuit, puis NVIDIA build (même modèle, quota indépendant). */
const PROVIDERS: Provider[] = [
  {
    name: 'openrouter',
    url: 'https://openrouter.ai/api/v1/chat/completions',
    model: 'nvidia/nemotron-3-ultra-550b-a55b:free',
    secret: 'OPENROUTER_API_KEY',
    options: { reasoning: { enabled: false } },
  },
  {
    name: 'nvidia',
    url: 'https://integrate.api.nvidia.com/v1/chat/completions',
    model: 'nvidia/nemotron-3-ultra-550b-a55b',
    secret: 'NVIDIA_API_KEY',
    options: { chat_template_kwargs: { enable_thinking: false } },
  },
];

const MAX_MESSAGES = 20;
const MAX_CONTENT = 2000;
const PROVIDER_TIMEOUT_MS = 12_000;

const json = <T>(body: T, status = 200) => Response.json(body, { status });

function parseMessages(body: unknown): ChatMessage[] | null {
  const messages = (body as { messages?: unknown } | null)?.messages;
  if (!Array.isArray(messages) || messages.length === 0 || messages.length > MAX_MESSAGES) {
    return null;
  }
  const valid = messages.every(
    (m: Partial<ChatMessage>) =>
      (m?.role === 'user' || m?.role === 'assistant') &&
      typeof m.content === 'string' &&
      m.content.trim().length > 0 &&
      m.content.length <= MAX_CONTENT,
  );
  if (!valid || messages[messages.length - 1].role !== 'user') return null;
  return messages.map(({ role, content }: ChatMessage) => ({ role, content }));
}

/** Réponse du fournisseur, ou null s'il échoue (erreur, quota, délai, réponse vide). */
async function complete(provider: Provider, env: Env, messages: ChatMessage[]) {
  try {
    const res = await fetch(provider.url, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${env[provider.secret]}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: provider.model,
        messages: [{ role: 'system', content: SYSTEM_PROMPT }, ...messages],
        max_tokens: 400,
        temperature: 0.3,
        ...provider.options,
      }),
      signal: AbortSignal.timeout(PROVIDER_TIMEOUT_MS),
    });
    if (!res.ok) {
      // Statut seulement : le contenu des conversations n'est jamais journalisé.
      console.warn(`assistant: ${provider.name} answered ${res.status}`);
      return null;
    }
    const data: { choices?: { message?: { content?: string | null } }[] } = await res.json();
    return data.choices?.[0]?.message?.content?.trim() || null;
  } catch (error) {
    console.warn(`assistant: ${provider.name} failed (${(error as Error).name})`);
    return null;
  }
}

/**
 * Service assistant (contrat contracts/assistant.openapi.yaml). Aucune conversation n'est stockée :
 * l'app renvoie l'historique à chaque appel.
 */
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (request.method !== 'POST' || url.pathname !== '/chat') {
      return json<ApiError>({ error: 'not_found' }, 404);
    }

    const ip = request.headers.get('CF-Connecting-IP') ?? 'unknown';
    if (!(await env.CHAT_LIMITER.limit({ key: ip })).success) {
      return json<ApiError>(
        { error: 'rate_limited', message: 'Trop de messages, réessayez dans une minute.' },
        429,
      );
    }

    const messages = parseMessages(await request.json().catch(() => null));
    if (!messages) {
      return json<ApiError>(
        {
          error: 'invalid_messages',
          message: `1 à ${MAX_MESSAGES} messages, le dernier venant de l'utilisateur, ${MAX_CONTENT} caractères maximum chacun.`,
        },
        400,
      );
    }

    const urgent = messages.some((m) => m.role === 'user' && URGENCY.test(m.content));
    for (const provider of PROVIDERS) {
      const reply = await complete(provider, env, messages);
      if (!reply) continue;
      return json<ChatReply>({
        reply: urgent && !/\bPCC\b/.test(reply) ? `${PCC_FIRST}\n\n${reply}` : reply,
      });
    }
    return json<ApiError>(
      { error: 'upstream_unavailable', message: "L'assistant est indisponible pour le moment." },
      503,
    );
  },
} satisfies ExportedHandler<Env>;
