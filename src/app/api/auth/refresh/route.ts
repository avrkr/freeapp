import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { verifyRefreshToken, signAccessToken } from '@/lib/auth';
import { serialize } from 'cookie';

export async function POST() {
    try {
        const cookieStore = await cookies();
        const refresh = cookieStore.get('refreshToken')?.value;

        if (!refresh) {
            return NextResponse.json({ error: 'Refresh token missing' }, { status: 401 });
        }

        const decoded = verifyRefreshToken(refresh) as any;
        if (!decoded) {
            return NextResponse.json({ error: 'Invalid refresh token' }, { status: 401 });
        }

        const newAccessToken = signAccessToken({
            userId: decoded.userId,
            email: decoded.email,
            name: decoded.name
        });

        const response = NextResponse.json({ message: 'Token refreshed' });

        response.headers.append('Set-Cookie', serialize('accessToken', newAccessToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'strict',
            maxAge: 15 * 60,
            path: '/',
        }));

        return response;
    } catch (error) {
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
