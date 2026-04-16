import { createRouter, createWebHashHistory, type RouteRecordRaw } from "vue-router";

import MainLayout from "@/layouts/MainLayout.vue";
import { useUserStore } from "@/stores/user";

const routes: RouteRecordRaw[] = [
  {
    path: "/login",
    name: "login",
    component: () => import("@/views/login/LoginView.vue")
  },
  {
    path: "/",
    component: MainLayout,
    redirect: "/dashboard",
    children: [
      {
        path: "/dashboard",
        name: "dashboard",
        component: () => import("@/views/dashboard/DashboardView.vue")
      },
      {
        path: "/customer",
        name: "customer",
        component: () => import("@/views/customer/CustomerView.vue")
      },
      {
        path: "/chat",
        name: "chat",
        component: () => import("@/views/chat/ChatView.vue")
      },
      {
        path: "/workorder",
        name: "workorder",
        component: () => import("@/views/workorder/WorkorderView.vue")
      },
      {
        path: "/settings",
        name: "settings",
        component: () => import("@/views/settings/SettingsView.vue")
      }
    ]
  }
];

const router = createRouter({
  history: createWebHashHistory(),
  routes
});

router.beforeEach((to, _from, next) => {
  const userStore = useUserStore();
  if (to.path !== "/login" && !userStore.isAuthenticated()) {
    next("/login");
    return;
  }
  next();
});

export default router;
