<template>
  <div class="login-page">
    <a-card title="客服系统登录" class="login-card">
      <!-- ✅ 修复：必须绑定 model -->
      <a-form v-model:model="formState" layout="vertical" @finish="onSubmit">
        <a-form-item
          label="用户名"
          name="username"
          :rules="[{ required: true, message: '请输入用户名' }]"
        >
          <a-input v-model:value="formState.username" placeholder="admin" />
        </a-form-item>

        <a-form-item
          label="密码"
          name="password"
          :rules="[{ required: true, message: '请输入密码' }]"
        >
          <a-input-password
            v-model:value="formState.password"
            placeholder="123456"
            show-password-icon
          />
        </a-form-item>

        <a-button type="primary" html-type="submit" block :loading="submitting">
          登录
        </a-button>
      </a-form>
    </a-card>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref } from "vue";
import { useRouter } from "vue-router";
import { message } from "ant-design-vue"; // ✅ 修复：必须导入

import { useUserStore } from "@/stores/user";
import type { UserInfo } from "@/types/domain";

interface LoginFormState {
  username: string;
  password: string;
}

const router = useRouter();
const userStore = useUserStore();

const formState = reactive<LoginFormState>({
  username: "",
  password: ""
});

const VALID_USERNAME = "admin";
const VALID_PASSWORD = "123456";

// 防重复提交
const submitting = ref(false);

/** 登录提交 */
async function onSubmit() {
  if (submitting.value) return;

  try {
    submitting.value = true;

    if (
      formState.username.trim() !== VALID_USERNAME ||
      formState.password !== VALID_PASSWORD
    ) {
      message.error("用户名或密码错误");
      return;
    }

    const demoUser: UserInfo = {
      id: "u-1",
      name: formState.username,
      roles: ["agent", "admin"],
      token: "demo-token"
    };

    userStore.setUser(demoUser);
    message.success("登录成功");

    await router.push("/dashboard");
  } catch {
    message.error("登录失败");
  } finally {
    submitting.value = false;
  }
}
</script>

<style scoped>
.login-page {
  display: flex;
  height: 100vh;
  align-items: center;
  justify-content: center;
}
.login-card {
  width: 360px;
}
</style>
