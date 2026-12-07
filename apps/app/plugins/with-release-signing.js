// Signature release de l'APK et de l'AAB : keystore fournie par variables d'environnement
// (secrets GitHub dans la CI de release, voir docs/deployment.md). Sans ANDROID_KEYSTORE_PATH,
// le build release garde la clé debug générée par Expo.
const { withAppBuildGradle } = require('expo/config-plugins');

const RELEASE_CONFIG = `
        release {
            def keystorePath = System.getenv('ANDROID_KEYSTORE_PATH')
            if (keystorePath) {
                storeFile file(keystorePath)
                storePassword System.getenv('ANDROID_KEYSTORE_PASSWORD')
                keyAlias System.getenv('ANDROID_KEY_ALIAS')
                keyPassword System.getenv('ANDROID_KEY_PASSWORD')
            }
        }`;

function replaceOnce(source, search, replacement) {
  const at = source.indexOf(search);
  if (at === -1 || source.indexOf(search, at + 1) !== -1) {
    throw new Error(
      `with-release-signing: « ${search.trim()} » introuvable ou ambigu dans build.gradle`,
    );
  }
  return source.slice(0, at) + replacement + source.slice(at + search.length);
}

module.exports = (config) =>
  withAppBuildGradle(config, (mod) => {
    let gradle = mod.modResults.contents;
    if (gradle.includes("System.getenv('ANDROID_KEYSTORE_PATH')")) return mod;
    gradle = replaceOnce(gradle, 'signingConfigs {', `signingConfigs {${RELEASE_CONFIG}`);
    gradle = replaceOnce(
      gradle,
      `// see https://reactnative.dev/docs/signed-apk-android.
            signingConfig signingConfigs.debug`,
      `// see https://reactnative.dev/docs/signed-apk-android.
            signingConfig System.getenv('ANDROID_KEYSTORE_PATH') ? signingConfigs.release : signingConfigs.debug`,
    );
    mod.modResults.contents = gradle;
    return mod;
  });
