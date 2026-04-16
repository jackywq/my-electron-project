<template>
  <a-card title="系统配置">
    <a-space direction="vertical">
      <a-button @click="handleToggleTop">窗口置顶切换</a-button>
      <a-button @click="handleDesktopNotify">触发桌面通知</a-button>
      <a-button @click="appStore.toggleTheme">切换主题（{{ appStore.theme }}）</a-button>
    </a-space>
  </a-card>
</template>

<script setup lang="ts">
import { notifyDesktop, toggleAlwaysOnTop } from "@/services/ipc/electron";
import { useAppStore } from "@/stores/app";

const appStore = useAppStore();

/** toggles current desktop window always-on-top status */
async function handleToggleTop(): Promise<void> {
  await toggleAlwaysOnTop();
}

/** dispatches one demo desktop notification */
async function handleDesktopNotify(): Promise<void> {
  await notifyDesktop("客服通知", "你有一条新的会话消息");
}
</script>
