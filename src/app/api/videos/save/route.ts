import { NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import Video from '@/models/Video';
import { cookies } from 'next/headers';
import { verifyAccessToken } from '@/lib/auth';

export async function POST(req: Request) {
    try {
        const { title, description, videoUrl, size, mimeType } = await req.json();

        const cookieStore = await cookies();
        const token = cookieStore.get('accessToken')?.value;
        if (!token) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

        const decoded = verifyAccessToken(token) as any;
        if (!decoded) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

        await connectDB();

        const video = await Video.create({
            title,
            description,
            videoUrl,
            size,
            mimeType,
            owner: decoded.userId,
        });

        return NextResponse.json({ message: 'Video saved successfully', video }, { status: 201 });
    } catch (error: any) {
        console.error('Save video error:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
