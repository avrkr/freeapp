import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { verifyAccessToken } from '@/lib/auth';

export async function GET() {
    const cookieStore = await cookies();
    const token = cookieStore.get('accessToken')?.value;

    if (!token) {
        return NextResponse.json({ user: null }, { status: 401 });
    }

    const decoded = verifyAccessToken(token);
    if (!decoded) {
        return NextResponse.json({ user: null }, { status: 401 });
    }

    return NextResponse.json({ user: decoded });
}
