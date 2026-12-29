# 푹잠 하차알람

목적지 근처에서 알려주는 하차 알람 앱입니다. 웹 버전은 GitHub Pages에서 사용할 수 있고, Android/iOS 네이티브 앱은 Capacitor로 빌드합니다.

## 네이티브 앱 개발

Node.js 24 이상이 필요합니다.

```sh
npm ci
npm run cap:sync
npm run cap:open:android
# 또는 macOS에서
npm run cap:open:ios
```

Android Studio 또는 Xcode에서 기기에 설치하고 위치 권한과 알림 권한을 허용하세요. 추적을 시작하면 Android는 상단 고정 알림으로 백그라운드 위치 사용을 표시하며, iOS는 위치 백그라운드 모드를 사용합니다. 도착 알림은 운영체제 알림으로도 전달됩니다.

운영체제의 강제 종료/강제 중지, 권한 철회, 배터리 절약 설정은 위치 추적을 중단시킬 수 있습니다. 위치 권한과 알림 권한을 허용하고 앱을 강제 종료하지 않아야 합니다.

## 웹 앱

`npm ci && npm run build`로 네이티브 앱에 포함할 정적 파일을 만듭니다. 기존 GitHub Pages 배포는 저장소의 웹 파일을 그대로 배포하며, 모바일 브라우저에서는 백그라운드 추적이 보장되지 않습니다.
