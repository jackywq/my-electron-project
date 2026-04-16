import { defineStore } from "pinia";
import { ref } from "vue";

type ThemeType = "light" | "dark";

export const useAppStore = defineStore("app", () => {
  const theme = ref<ThemeType>("light");

  /** toggles light/dark mode */
  function toggleTheme(): void {
    theme.value = theme.value === "light" ? "dark" : "light";
  }

  return {
    theme,
    toggleTheme
  };
});
