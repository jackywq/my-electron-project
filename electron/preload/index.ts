import { contextBridge, ipcRenderer } from "electron";

import { IPC_CHANNELS } from "../ipc/channels";

interface NotifyPayload {
  title: string;
  body: string;
}

const electronApi = {
  /** @param payload desktop notification body and title */
  async notify(payload: NotifyPayload): Promise<void> {
    await ipcRenderer.invoke(IPC_CHANNELS.notify, payload);
  },
  /** @returns latest always-on-top status */
  async toggleAlwaysOnTop(): Promise<boolean> {
    return ipcRenderer.invoke(IPC_CHANNELS.toggleAlwaysOnTop);
  }
};

contextBridge.exposeInMainWorld("electronApi", electronApi);
