<template>
  <a-card title="客服会话">
    <a-list :data-source="chatStore.messages" bordered>
      <template #renderItem="{ item }">
        <a-list-item>
          <a-typography-text strong>{{ item.sender }}:</a-typography-text>
          <span>{{ item.content }}</span>
        </a-list-item>
      </template>
    </a-list>
  </a-card>
</template>

<script setup lang="ts">
import { useChatStore } from "@/stores/chat";

const chatStore = useChatStore();
</script>
