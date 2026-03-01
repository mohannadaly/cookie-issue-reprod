import { createFileRoute } from '@tanstack/react-router'
import { useEffect, useState } from 'react'

export const Route = createFileRoute('/')({
  component: () => {
    const [response, setResponse] = useState<Record<string, string>>({});

    useEffect(() => {
      fetch('/api/headers')
        .then(res => res.json())
        .then(setResponse)
    }, [])

    if(!response.cookie) return <p>Loading...</p>
    
    return <>
      <div>
        <p>Request Cookie: {window.document.cookie}</p>
        <p>Response Cookie: {response.cookie}</p>
      </div>
    </>
  }
})