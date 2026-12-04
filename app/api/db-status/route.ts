export const dynamic = 'force-dynamic'

export async function GET() {
  const url =
    process.env.NEXT_PUBLIC_SUPABASE_URL ??
    process.env.SUPABASE_URL ??
    process.env.VITE_SUPABASE_URL
  const key =
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ??
    process.env.SUPABASE_PUBLISHABLE_KEY ??
    process.env.VITE_SUPABASE_ANON_KEY

  if (!url || !key) {
    return Response.json(
      { connected: false, error: 'Supabase environment variables are missing.' },
      { status: 503 },
    )
  }

  try {
    const response = await fetch(`${url}/auth/v1/settings`, {
      headers: {
        apikey: key,
        Authorization: `Bearer ${key}`,
      },
      cache: 'no-store',
    })

    if (!response.ok) {
      const body = await response.text()
      return Response.json(
        { connected: false, error: `Supabase returned ${response.status}.`, details: body },
        { status: 502 },
      )
    }

    return Response.json({ connected: true, projectUrl: url })
  } catch (error) {
    return Response.json(
      {
        connected: false,
        error: error instanceof Error ? error.message : 'Unable to reach Supabase.',
      },
      { status: 502 },
    )
  }
}
