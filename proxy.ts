import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
// This function can be marked `async` if using `await` inside
export function proxy(request: NextRequest) {
    console.log('--- INTERCEPTANDO ROTA:', request.nextUrl.pathname)
    const token = request.cookies.get('cookie')?.value;
    if (!token) {
        return NextResponse.redirect(new URL('/', request.url))
    }
    return NextResponse.next()
}

export const config = {
    matcher: ['/home/:path*'],
}