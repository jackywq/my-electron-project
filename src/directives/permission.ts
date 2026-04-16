import type { App, DirectiveBinding } from "vue";

import { useUserStore } from "@/stores/user";

/** @param roles required permission roles; @returns has role permission */
function hasPermission(roles: string[]): boolean {
  const userStore = useUserStore();
  const userRoles = userStore.userInfo?.roles ?? [];
  return roles.some((role) => userRoles.includes(role));
}

/** @param app vue app instance */
export function setupPermissionDirective(app: App): void {
  app.directive("permission", {
    mounted(el: HTMLElement, binding: DirectiveBinding<string[]>) {
      if (!Array.isArray(binding.value) || binding.value.length === 0) {
        return;
      }

      if (!hasPermission(binding.value)) {
        el.parentNode?.removeChild(el);
      }
    }
  });
}
