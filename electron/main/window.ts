import { BrowserWindow } from "electron";

let mainWindow: BrowserWindow | null = null;

/** @returns current main browser window instance */
export function getMainWindow(): BrowserWindow | null {
  return mainWindow;
}

/** @param window Electron browser window to cache globally */
export function setMainWindow(window: BrowserWindow): void {
  mainWindow = window;
}
