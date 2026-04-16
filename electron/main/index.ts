import { app, BrowserWindow } from "electron";
import path from "node:path";

import { registerIpcHandlers } from "../ipc/handlers";
import { setMainWindow } from "./window";

const devServerUrl = process.env.VITE_DEV_SERVER_URL;

/** creates and configures primary browser window */
function createMainWindow(): BrowserWindow {
  const mainWindow = new BrowserWindow({
    height: 860,
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: false,
      preload: path.join(__dirname, "../preload/index.js")
    },
    width: 1360
  });

  if (devServerUrl) {
    mainWindow.loadURL(devServerUrl);
  } else {
    mainWindow.loadFile(path.join(__dirname, "../../dist/index.html"));
  }

  setMainWindow(mainWindow);
  return mainWindow;
}

app.whenReady().then(() => {
  registerIpcHandlers();
  createMainWindow();

  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createMainWindow();
    }
  });
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") {
    app.quit();
  }
});
