import { defineStore } from "pinia";
import { ref } from "vue";

import type { UserInfo } from "@/types/domain";

export const useUserStore = defineStore("user", () => {
  const userInfo = ref<UserInfo | null>(null);

  /** @returns whether current user has logged in */
  function isAuthenticated(): boolean {
    return userInfo.value !== null && userInfo.value.token.length > 0;
  }

  /** @param nextUser user payload to update global user info */
  function setUser(nextUser: UserInfo): void {
    userInfo.value = nextUser;
  }

  /** clears current login session */
  function logout(): void {
    userInfo.value = null;
  }

  return {
    isAuthenticated,
    logout,
    setUser,
    userInfo
  };
});
