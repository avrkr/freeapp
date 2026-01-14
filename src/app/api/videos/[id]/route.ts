import { NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import Video from '@/models/Video';
import { cookies } from 'next/headers';
import { verifyAccessToken } from '@/lib/auth';
import { del } from '@vercel/blob';

export async function GET(req: Request, { params }: { params: Promise<{ id: string }> }) {
    try {
        const { id } = await params;
        await connectDB();

        const video = await Video.findById(id).populate('owner', 'name');

        if (!video) {
            return NextResponse.json({ error: 'Video not found' }, { status: 404 });
        }

        return NextResponse.json({ video });
    } catch (error: any) {
        console.error('Fetch video error:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}

export async function DELETE(req: Request, { params }: { params: Promise<{ id: string }> }) {
    try {
        const { id } = await params;

        const cookieStore = await cookies();
        const token = cookieStore.get('accessToken')?.value;
        if (!token) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

        const decoded = verifyAccessToken(token) as any;
        if (!decoded) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

        await connectDB();

        const video = await Video.findById(id);

        if (!video) {
            return NextResponse.json({ error: 'Video not found' }, { status: 404 });
        }

        if (video.owner.toString() !== decoded.userId) {
            return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
        }

        // Delete from Vercel Blob
        try {
            await del(video.videoUrl);
        } catch (e) {
            console.error('Error deleting from blob storage:', e);
        }

        // Delete from MongoDB
        await Video.findByIdAndDelete(id);

        return NextResponse.json({ message: 'Video deleted successfully' });
    } catch (error: any) {
        console.error('Delete video error:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
