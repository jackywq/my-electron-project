import { defineStore } from "pinia";
import { ref } from "vue";

import type { Customer } from "@/types/domain";

export const useCustomerStore = defineStore("customer", () => {
  const customers = ref<Customer[]>([]);

  /** @param nextCustomers replace customer list */
  function setCustomers(nextCustomers: Customer[]): void {
    customers.value = nextCustomers;
  }

  return {
    customers,
    setCustomers
  };
});
