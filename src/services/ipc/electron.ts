/** @returns whether app window should be always on top */
export async function toggleAlwaysOnTop(): Promise<boolean> {
  return window.electronApi.toggleAlwaysOnTop();
}

/** @param title message title; @param body message body */
export async function notifyDesktop(title: string, body: string): Promise<void> {
  await window.electronApi.notify({ body, title });
}
