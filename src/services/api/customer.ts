import requestClient from "@/utils/request";

import type { Customer } from "@/types/domain";

/** @returns customer list */
export async function fetchCustomersApi(): Promise<Customer[]> {
  const response = await requestClient.get<Customer[]>("/customers");
  return response.data;
}
