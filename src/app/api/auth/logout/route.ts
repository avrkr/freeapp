import { NextResponse } from 'next/server';
import { serialize } from 'cookie';

export async function POST() {
    const response = NextResponse.json({ message: 'Logged out successfully' });

    response.headers.append('Set-Cookie', serialize('accessToken', '', {
        maxAge: -1,
        path: '/',
    }));

    response.headers.append('Set-Cookie', serialize('refreshToken', '', {
        maxAge: -1,
        path: '/',
    }));

    return response;
}
