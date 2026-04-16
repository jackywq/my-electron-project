<template>
  <a-card title="工单系统">
    <a-table :columns="columns" :data-source="workorderStore.workorders" :pagination="false" row-key="id" />
  </a-card>
</template>

<script setup lang="ts">
import { onMounted } from "vue";

import { fetchWorkordersApi } from "@/services/api/workorder";
import { useWorkorderStore } from "@/stores/workorder";

const workorderStore = useWorkorderStore();
const columns = [
  { dataIndex: "subject", title: "工单标题" },
  { dataIndex: "status", title: "状态" },
  { dataIndex: "assignee", title: "处理人" }
];

/** loads workorder list from backend */
async function loadWorkorders(): Promise<void> {
  try {
    const workorders = await fetchWorkordersApi();
    workorderStore.setWorkorders(workorders);
  } catch {
    workorderStore.setWorkorders([]);
  }
}

onMounted(() => {
  loadWorkorders();
});
</script>
