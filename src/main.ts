import "ant-design-vue/dist/reset.css";
import "@/assets/styles/global.css";

import Antd from "ant-design-vue";
import { createPinia } from "pinia";
import { createApp } from "vue";

import App from "@/App.vue";
import { setupPermissionDirective } from "@/directives/permission";
import router from "@/router";

const app = createApp(App);

app.use(createPinia());
app.use(router);
app.use(Antd);
setupPermissionDirective(app);

app.mount("#app");
