import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
    // ページリクエストのみに実行
    if(!request.nextUrl.pathname.includes('.')){
        console.log('ミドルウェアのテスト')
    }
    // リクエストを次の処理に進める
    return NextResponse.next()
}

export const config = {
    matcher: ['/blog/:path*']
}