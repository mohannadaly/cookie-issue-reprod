import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/api/headers')({
  server: {
    handlers: {
      GET: async ({ request }) => {
        return new Response(JSON.stringify({cookie: request.headers.get('cookie') ?? ''}), {
          headers: {
            'Content-Type': 'application/json',
          },
        })
      },
    },
  }
})