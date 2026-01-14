import { NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import Video from '@/models/Video';
import { cookies } from 'next/headers';
import { verifyAccessToken } from '@/lib/auth';

export async function GET() {
    try {
        const cookieStore = await cookies();
        const token = cookieStore.get('accessToken')?.value;
        if (!token) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

        const decoded = verifyAccessToken(token) as any;
        if (!decoded) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

        await connectDB();

        const videos = await Video.find({ owner: decoded.userId }).sort({ createdAt: -1 });

        return NextResponse.json({ videos });
    } catch (error: any) {
        console.error('Fetch videos error:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
