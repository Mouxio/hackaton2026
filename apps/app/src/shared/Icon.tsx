import { Image } from 'react-native';
import { colors } from './ui';
import arrow_left from '../../assets/icons/arrow-left.png';
import arrow_right from '../../assets/icons/arrow-right.png';
import bell from '../../assets/icons/bell.png';
import building_2 from '../../assets/icons/building-2.png';
import bus_front from '../../assets/icons/bus-front.png';
import chevron_right from '../../assets/icons/chevron-right.png';
import circle_check from '../../assets/icons/circle-check.png';
import clipboard_list from '../../assets/icons/clipboard-list.png';
import cloud_snow from '../../assets/icons/cloud-snow.png';
import droplet from '../../assets/icons/droplet.png';
import house from '../../assets/icons/house.png';
import lightbulb from '../../assets/icons/lightbulb.png';
import message_square_plus from '../../assets/icons/message-square-plus.png';
import moon from '../../assets/icons/moon.png';
import shield_alert from '../../assets/icons/shield-alert.png';
import shield_check from '../../assets/icons/shield-check.png';
import square_plus from '../../assets/icons/square-plus.png';
import thumbs_up from '../../assets/icons/thumbs-up.png';
import users from '../../assets/icons/users.png';

import assistant_bubble from '../../assets/icons/assistant-bubble.png';
import settings from '../../assets/icons/settings.png';
import triangle_alert from '../../assets/icons/triangle-alert.png';
import clipboard_check from '../../assets/icons/clipboard-check.png';
import home_filled from '../../assets/icons/home-filled.png';

import nurse from '../../assets/icons/nurse.png';
import brain from '../../assets/icons/brain.png';
import stretch from '../../assets/icons/stretch.png';
import eye_off from '../../assets/icons/eye-off.png';
import person from '../../assets/icons/person.png';
import more from '../../assets/icons/more.png';
import send from '../../assets/icons/send.png';
import heart_pulse from '../../assets/icons/heart-pulse.png';
import chat from '../../assets/icons/chat.png';

import collision from '../../assets/icons/collision.png';

const icons = {
  collision,
  nurse: nurse,
  brain: brain,
  stretch: stretch,
  'eye-off': eye_off,
  person: person,
  more: more,
  send: send,
  'heart-pulse': heart_pulse,
  chat: chat,
  'assistant-bubble': assistant_bubble,
  settings: settings,
  'triangle-alert': triangle_alert,
  'clipboard-check': clipboard_check,
  'home-filled': home_filled,
  'arrow-left': arrow_left,
  'arrow-right': arrow_right,
  bell: bell,
  'building-2': building_2,
  'bus-front': bus_front,
  'chevron-right': chevron_right,
  'circle-check': circle_check,
  'clipboard-list': clipboard_list,
  'cloud-snow': cloud_snow,
  droplet: droplet,
  house: house,
  lightbulb: lightbulb,
  'message-square-plus': message_square_plus,
  moon: moon,
  'shield-alert': shield_alert,
  'shield-check': shield_check,
  'square-plus': square_plus,
  'thumbs-up': thumbs_up,
  users: users,
};
export type IconName = keyof typeof icons;

export function Icon({
  name,
  size = 22,
  color = colors.text,
}: {
  name: IconName;
  size?: number;
  color?: string;
}) {
  return (
    <Image
      source={icons[name]}
      accessible={false}
      aria-hidden
      style={{ width: size, height: size, tintColor: color }}
    />
  );
}
