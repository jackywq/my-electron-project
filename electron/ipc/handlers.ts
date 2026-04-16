import { ipcMain } from "electron";

import { showDesktopNotification } from "../main/native";
import { getMainWindow } from "../main/window";
import { IPC_CHANNELS } from "./channels";

interface NotifyPayload {
  title: string;
  body: string;
}

/** binds all ipc handlers in one place */
export function registerIpcHandlers(): void {
  ipcMain.handle(IPC_CHANNELS.notify, (_event, payload: NotifyPayload) => {
    showDesktopNotification(payload);
  });

  ipcMain.handle(IPC_CHANNELS.toggleAlwaysOnTop, () => {
    const mainWindow = getMainWindow();
    if (!mainWindow) {
      return false;
    }
    const isAlwaysOnTop = !mainWindow.isAlwaysOnTop();
    mainWindow.setAlwaysOnTop(isAlwaysOnTop);
    return isAlwaysOnTop;
  });
}
