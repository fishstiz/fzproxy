import { env } from 'cloudflare:workers'
import { Hono } from 'hono'
import { cors } from 'hono/cors'
import { proxy } from 'hono/proxy'

const app = new Hono<{ Bindings: Env }>()

app.use('*', cors({ origin: env.ORIGIN }))

app.get('/', (c) => {
  const url = c.req.query('url')

  if (!url) {
    return c.json(
      {
        type: 'error/missing-required-query',
        title: "Missing 'url' parameter",
        status: 400,
        detail: "Missing mandatory 'url' parameter from request"
      },
      400
    )
  }

  return proxy(url, { raw: c.req.raw })
})

export default app
