import { defineStore } from "pinia";
import { computed, ref } from "vue";

import type { ChatMessage } from "@/types/domain";

export const useChatStore = defineStore("chat", () => {
  const messages = ref<ChatMessage[]>([]);

  const unreadCount = computed<number>(() => messages.value.filter((item) => item.sender === "customer").length);

  /** @param message append one chat message */
  function appendMessage(message: ChatMessage): void {
    messages.value.push(message);
  }

  return {
    appendMessage,
    messages,
    unreadCount
  };
});
