import requestClient from "@/utils/request";

import type { UserInfo } from "@/types/domain";

interface LoginPayload {
  username: string;
  password: string;
}

/** @param payload login form payload */
export async function loginApi(payload: LoginPayload): Promise<UserInfo> {
  const response = await requestClient.post<UserInfo>("/auth/login", payload);
  return response.data;
}
