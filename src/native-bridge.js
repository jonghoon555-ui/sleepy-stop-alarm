import { Capacitor, registerPlugin } from '@capacitor/core';

if (Capacitor.isNativePlatform()) {
  window.nativeBackgroundGeolocation = registerPlugin('BackgroundGeolocation');
  window.nativeLocalNotifications = registerPlugin('LocalNotifications');
}

window.dispatchEvent(new Event('native-geolocation-ready'));
