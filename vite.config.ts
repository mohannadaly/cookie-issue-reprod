import { defineConfig } from 'vite'

import { tanstackStart } from '@tanstack/react-start/plugin/vite'


import viteReact from '@vitejs/plugin-react'
import mkcert from 'vite-plugin-mkcert'
import { nitro } from 'nitro/vite'

const config = defineConfig({
  server: {
    port: 443,
  },
  plugins: [
    mkcert(),
    nitro(),
    tanstackStart(),
    viteReact(),
  ],
})

export default config
