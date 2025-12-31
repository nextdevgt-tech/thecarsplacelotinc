import { type NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/utils/supabase/proxy'

export async function proxy(request: NextRequest) {
  const { supabase, response } = createClient(request)
  const { data: { user } } = await supabase.auth.getUser()
  const pathname = request.nextUrl.pathname

  if (!user && pathname.startsWith('/x')) {
    const url = request.nextUrl.clone()
    url.pathname = '/login'
    return NextResponse.redirect(url)
  }

  if (user && pathname === '/login') {
    const url = request.nextUrl.clone()
    url.pathname = '/x'
    return NextResponse.redirect(url)
  }

  return response
}