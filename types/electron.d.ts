interface NotifyPayload {
  title: string;
  body: string;
}

interface ElectronApi {
  notify(payload: NotifyPayload): Promise<void>;
  toggleAlwaysOnTop(): Promise<boolean>;
}

declare global {
  interface Window {
    electronApi: ElectronApi;
  }
}

export {};
