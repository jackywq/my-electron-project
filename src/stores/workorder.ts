import { defineStore } from "pinia";
import { ref } from "vue";

import type { WorkOrder } from "@/types/domain";

export const useWorkorderStore = defineStore("workorder", () => {
  const workorders = ref<WorkOrder[]>([]);

  /** @param nextWorkorders replace all workorders */
  function setWorkorders(nextWorkorders: WorkOrder[]): void {
    workorders.value = nextWorkorders;
  }

  return {
    setWorkorders,
    workorders
  };
});
