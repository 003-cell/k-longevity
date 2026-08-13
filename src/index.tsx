import { Hono } from 'hono'

// Import the HTML file as a raw string at build time
// @ts-ignore
import indexHtml from '../public/index.html?raw'

const app = new Hono()

// Serve K-LONGEVITY platform for all routes
app.get('/*', (c) => {
  return c.html(indexHtml)
})

export default app
