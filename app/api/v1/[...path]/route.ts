import { NextRequest, NextResponse } from 'next/server'

export const runtime = 'nodejs'

function backendBaseUrl() {
  const configured = process.env.BACKEND_API_URL?.trim() || process.env.NEXT_PUBLIC_API_URL?.trim()
  if (configured) return configured.replace(/\/+$/, '').replace(/\/api\/v1$/, '') + '/api/v1'
  if (process.env.NODE_ENV !== 'production') return 'http://127.0.0.1:8000/api/v1'
  return null
}

async function proxy(request: NextRequest, context: { params: Promise<{ path: string[] }> }) {
  const baseUrl = backendBaseUrl()
  if (!baseUrl) {
    return NextResponse.json({ detail: 'Backend API URL is not configured' }, { status: 503 })
  }

  const { path } = await context.params
  const target = `${baseUrl}/${path.join('/')}${request.nextUrl.search}`
  const headers = new Headers()
  for (const name of ['authorization', 'content-type', 'cookie', 'accept']) {
    const value = request.headers.get(name)
    if (value) headers.set(name, value)
  }

  let response: Response
  try {
    response = await fetch(target, {
      method: request.method,
      headers,
      body: request.method === 'GET' || request.method === 'HEAD' ? undefined : await request.arrayBuffer(),
      redirect: 'manual',
      cache: 'no-store',
    })
  } catch (error) {
    console.error('[v0] Backend API proxy failed', { target, error: error instanceof Error ? error.message : 'unknown error' })
    return NextResponse.json({ detail: 'Backend API unavailable' }, { status: 502 })
  }
  const responseHeaders = new Headers()
  const contentType = response.headers.get('content-type')
  if (contentType) responseHeaders.set('content-type', contentType)
  const setCookie = response.headers.get('set-cookie')
  if (setCookie) responseHeaders.set('set-cookie', setCookie)
  return new NextResponse(response.body, { status: response.status, headers: responseHeaders })
}

export const GET = proxy
export const POST = proxy
export const PUT = proxy
export const PATCH = proxy
export const DELETE = proxy
