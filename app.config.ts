import {ConfigContext , ExpoConfig } from 'expo/Config';

const IS_DEV = process.env.APP_VARIANT === 'development';
const IS_PREVIEW = process.env.APP_VARIANT === 'preview';

const getUniqueIdentifier = () => {
  if (IS_DEV) {
    return 'com.obakkali.stickersmash.dev';
  }

  if (IS_PREVIEW) {
    return 'com.obakkali.stickersmash.preview';
  }

  return 'com.obakkali.stickersmash';
};

const getAppName = () => {
  if (IS_DEV) {
    return 'StickerSmash (Dev)';
  }

  if (IS_PREVIEW) {
    return 'StickerSmash (Preview)';
  }

  return 'StickerSmash: Emoji Stickers';
};


export default ({ config }: ConfigContext ) :ExpoConfig  => ({
  ...config,
    "name": getAppName() ,
    "slug": "StickerSmash",
    "version": "1.0.0",
    "orientation": "portrait",
    "icon": "./assets/images/icon.png",
    "scheme": "stickersmash",
    "userInterfaceStyle": "automatic",
    "newArchEnabled": true,
    "ios": {
       ...config.ios,
      bundleIdentifier: getUniqueIdentifier(),
      "supportsTablet": true,
    },
    "android": {
        ...config.android,
       package: getUniqueIdentifier(),
      "adaptiveIcon": {
        "backgroundColor": "#E6F4FE",
        "foregroundImage": "./assets/images/android-icon-foreground.png",
        // "backgroundImage": "./assets/images/android-icon-background.png",
        // "monochromeImage": "./assets/images/android-icon-monochrome.png"
      },
      "edgeToEdgeEnabled": true,
      "predictiveBackGestureEnabled": false,

    },
    "web": {
      "output": "static",
      "favicon": "./assets/images/favicon.png"
    },
    "plugins": [
      "expo-router",
      [
        "expo-splash-screen",
        {
          "image": "./assets/images/splash-icon.png",
          "imageWidth": 200,
          "resizeMode": "contain",
          "backgroundColor": "#ffffff",
          "dark": {
            "backgroundColor": "#000000"
          }
        }
      ]
    ],
    "experiments": {
      "typedRoutes": true,
      "reactCompiler": true
    },
    "extra": {
      "router": {},
      "eas": {
        "projectId": "f24f79ae-46fd-460d-8edf-e37d0d6da423"
      }
    },
    "updates": {
    "url": "https://u.expo.dev/f24f79ae-46fd-460d-8edf-e37d0d6da423"
  },
  "runtimeVersion": {
    "policy": "appVersion"
  },
    "owner": "obakkali"

});
