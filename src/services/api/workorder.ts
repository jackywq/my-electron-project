import requestClient from "@/utils/request";

import type { WorkOrder } from "@/types/domain";

/** @returns workorder list */
export async function fetchWorkordersApi(): Promise<WorkOrder[]> {
  const response = await requestClient.get<WorkOrder[]>("/workorders");
  return response.data;
}
