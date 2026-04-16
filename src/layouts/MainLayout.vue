<template>
  <a-layout class="layout-shell">
    <a-layout-sider width="220">
      <a-menu
        :selected-keys="[selectedKey]"
        mode="inline"
        theme="dark"
        @click="handleMenuClick"
      >
        <a-menu-item key="/dashboard">
          <span class="menu-icon">📊</span>
          <span>仪表盘</span>
        </a-menu-item>
        <a-menu-item key="/customer">
          <span class="menu-icon">👥</span>
          <span>客户管理</span>
        </a-menu-item>
        <a-menu-item key="/chat">
          <span class="menu-icon">💬</span>
          <span>客服会话</span>
        </a-menu-item>
        <a-menu-item key="/workorder">
          <span class="menu-icon">🧾</span>
          <span>工单系统</span>
        </a-menu-item>
        <a-menu-item key="/settings">
          <span class="menu-icon">⚙️</span>
          <span>系统配置</span>
        </a-menu-item>
      </a-menu>
    </a-layout-sider>

    <a-layout>
      <a-layout-header class="layout-header">
        <div class="header-inner">
          <span class="header-title">客服管理系统</span>
          <div class="header-actions">
            <span class="header-user">{{ displayName }}</span>
            <a-button type="link" danger @click="handleLogout">
              退出登录
            </a-button>
          </div>
        </div>
      </a-layout-header>

      <a-layout-content class="layout-content">
        <router-view />
      </a-layout-content>
    </a-layout>
  </a-layout>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { useRoute, useRouter } from "vue-router";

import { useUserStore } from "@/stores/user";

const route = useRoute();
const router = useRouter();
const userStore = useUserStore();
const selectedKey = computed<string>(() => route.path);

// 计算用户显示名称
const displayName = computed(() => {
  return userStore.userInfo?.name || "未登录用户";
});

function handleMenuClick(info: { key: string | number }): void {
  router.push(String(info.key));
}

// 退出登录方法
async function handleLogout() {
  userStore.logout();
  // 跳转到登录页
  await router.replace("/login");
}
</script>

<style scoped>
.layout-shell {
  height: 100vh;
}

.layout-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 24px;
  background: #fff;
}

.header-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
}

.header-title {
  font-size: 18px;
  font-weight: 600;
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 16px;
}

.header-user {
  font-size: 14px;
}

.layout-content {
  padding: 16px;
}

.menu-icon {
  display: inline-block;
  width: 18px;
  margin-right: 8px;
  text-align: center;
}
</style>
