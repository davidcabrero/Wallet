declare module 'react-native-push-notification' {
  interface NotificationConfig {
    onNotification?: (notification: any) => void;
    requestPermissions?: boolean;
  }

  interface LocalNotification {
    title: string;
    message: string;
    playSound?: boolean;
    soundName?: string;
  }

  const PushNotification: {
    configure: (config: NotificationConfig) => void;
    localNotification: (notification: LocalNotification) => void;
  };

  export default PushNotification;
}

declare module 'react-native-nfc-manager' {
  export enum NfcTech {
    Ndef = 'Ndef',
  }

  const NfcManager: {
    start: () => Promise<void>;
    stop: () => void;
    isEnabled: () => Promise<boolean>;
    requestTechnology: (tech: NfcTech) => Promise<void>;
    cancelTechnologyRequest: () => Promise<void>;
    getTag: () => Promise<any>;
  };

  export default NfcManager;
  export { NfcTech };
}

declare module 'react-native-linear-gradient' {
  import { Component } from 'react';
  import { ViewStyle } from 'react-native';

  interface LinearGradientProps {
    colors: string[];
    style?: ViewStyle;
    start?: { x: number; y: number };
    end?: { x: number; y: number };
    children?: React.ReactNode;
  }

  export default class LinearGradient extends Component<LinearGradientProps> {}
}

declare module 'uuid' {
  export function v4(): string;
}
