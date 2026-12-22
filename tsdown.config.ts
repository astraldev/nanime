import { builder } from '@nuxt/module-builder/tsdown'
import { build, defineConfig } from 'tsdown'
import vueConfig from './build/tsdown.vue.config.ts'
import presetsConfig from './build/tsdown.presets.config.ts'
import experimentalConfig from './build/tsdown.experimental.config.ts'

export default defineConfig({
  plugins: [builder()],
  hooks: {
    async 'build:done'() {
      await build({ ...vueConfig, config: false })
      await build({ ...presetsConfig, config: false })
      await build({ ...experimentalConfig, config: false })
    },
  },
})
