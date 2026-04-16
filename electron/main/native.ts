import { Notification } from "electron";

interface NotifyPayload {
  title: string;
  body: string;
}

/** @param payload desktop notification content */
export function showDesktopNotification(payload: NotifyPayload): void {
  if (!Notification.isSupported()) {
    return;
  }

  const notification = new Notification({
    body: payload.body,
    title: payload.title
  });

  notification.show();
}
