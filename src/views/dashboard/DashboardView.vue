<template>
  <a-row :gutter="16">
    <a-col :span="8">
      <a-card title="今日会话">{{ chatStore.unreadCount }} 条待处理消息</a-card>
    </a-col>
    <a-col :span="8">
      <a-card title="客户总量">{{ customerStore.customers.length }} 人</a-card>
    </a-col>
    <a-col :span="8">
      <a-card title="工单总量">{{ workorderStore.workorders.length }} 单</a-card>
    </a-col>
  </a-row>
</template>

<script setup lang="ts">
import { useChatStore } from "@/stores/chat";
import { useCustomerStore } from "@/stores/customer";
import { useWorkorderStore } from "@/stores/workorder";

const chatStore = useChatStore();
const customerStore = useCustomerStore();
const workorderStore = useWorkorderStore();
</script>
