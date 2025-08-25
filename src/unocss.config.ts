import { defineConfig, type UserConfig } from 'unocss'

export default defineConfig<UserConfig>({
  rules: [[/^h-\[(\d+)vh-(\d+)px\]$/, ([, vh, px]) => ({ height: `calc(${vh}vh - ${px}px)` })]],
})
