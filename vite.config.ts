import build from '@hono/vite-build/cloudflare-workers'
import devServer from '@hono/vite-dev-server'
import adapter from '@hono/vite-dev-server/cloudflare'
import { defineConfig } from 'vite'

// Cloudflare Workers 배포용 빌드: src/index.tsx → dist/index.js
// 정적 파일(public/)은 wrangler.jsonc 의 assets 설정으로 직접 업로드되므로 dist 로 복사하지 않는다.
export default defineConfig({
  build: { copyPublicDir: false },
  plugins: [
    build({ entry: 'src/index.tsx', emptyOutDir: true }),
    devServer({
      adapter,
      entry: 'src/index.tsx'
    })
  ]
})
