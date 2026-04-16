<template>
  <a-card title="客户管理">
    <a-table :columns="columns" :data-source="customerStore.customers" :pagination="false" row-key="id" />
  </a-card>
</template>

<script setup lang="ts">
import { onMounted } from "vue";

import { fetchCustomersApi } from "@/services/api/customer";
import { useCustomerStore } from "@/stores/customer";

const customerStore = useCustomerStore();
const columns = [
  { dataIndex: "name", title: "姓名" },
  { dataIndex: "phone", title: "手机号" },
  { dataIndex: "tags", title: "标签" }
];

/** loads customer list from backend */
async function loadCustomers(): Promise<void> {
  try {
    const customers = await fetchCustomersApi();
    customerStore.setCustomers(customers);
  } catch {
    customerStore.setCustomers([]);
  }
}

onMounted(() => {
  loadCustomers();
});
</script>
