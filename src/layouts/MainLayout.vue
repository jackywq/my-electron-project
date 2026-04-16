<template>
  <a-layout class="layout-shell">
    <a-layout-sider width="220">
      <a-menu
        :selected-keys="[selectedKey]"
        mode="inline"
        theme="dark"
        @click="handleMenuClick"
      >
        <a-menu-item key="/dashboard">数据看板</a-menu-item>
        <a-menu-item key="/customer">客户管理</a-menu-item>
        <a-menu-item key="/chat">客服会话</a-menu-item>
        <a-menu-item key="/workorder">工单系统</a-menu-item>
        <a-menu-item key="/settings">系统配置</a-menu-item>
      </a-menu>
    </a-layout-sider>
    <a-layout>
      <a-layout-header class="layout-header">客服管理系统</a-layout-header>
      <a-layout-content class="layout-content">
        <router-view />
      </a-layout-content>
    </a-layout>
  </a-layout>
</template>

<script setup lang="ts">
import type { MenuProps } from "ant-design-vue";

import { computed } from "vue";
import { useRoute, useRouter } from "vue-router";

const route = useRoute();
const router = useRouter();

const selectedKey = computed<string>(() => route.path);

/** @param info antd menu click event payload */
function handleMenuClick(info: MenuProps["onClick"] extends (...args: infer P) => unknown ? P[0] : never): void {
  router.push(String(info.key));
}
</script>

<style scoped>
.layout-shell {
  height: 100vh;
}

.layout-header {
  background: #fff;
  border-bottom: 1px solid #f0f0f0;
  font-size: 16px;
  font-weight: 600;
}

.layout-content {
  padding: 16px;
}
</style>
