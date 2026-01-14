import { handleUpload, type HandleUploadBody } from '@vercel/blob/client';
import { NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import Video from '@/models/Video';
import { cookies } from 'next/headers';
import { verifyAccessToken } from '@/lib/auth';

export async function POST(request: Request): Promise<NextResponse> {
    const body = (await request.json()) as HandleUploadBody;

    try {
        const jsonResponse = await handleUpload({
            body,
            request,
            onBeforeGenerateToken: async (pathname: string) => {
                // Authenticate user
                const cookieStore = await cookies();
                const token = cookieStore.get('accessToken')?.value;
                if (!token) throw new Error('Unauthorized');

                const decoded = verifyAccessToken(token) as any;
                if (!decoded) throw new Error('Unauthorized');

                return {
                    allowedContentTypes: ['video/mp4', 'video/webm', 'video/quicktime'],
                    tokenPayload: JSON.stringify({
                        userId: decoded.userId,
                    }),
                };
            },
            onUploadCompleted: async ({ blob, tokenPayload }: { blob: any, tokenPayload?: string | null }) => {
                // This is called by Vercel Blob after the file has been uploaded
                console.log('blob upload completed', blob, tokenPayload);

                try {
                    const { userId } = JSON.parse(tokenPayload as string);
                    await connectDB();

                    // We need title and description from the client. 
                    // Since onUploadCompleted is called by Vercel, we might need to send these via metadata or handle it differently.
                    // Alternative: The client sends metadata to the blob upload, or we perform a second request to save metadata.
                    // However, the simplest way is to save metadata in a separate step or pass it via custom metadata in blob.

                    // For now, let's assume the client will call a separate endpoint to save metadata after upload.
                    // Or we can use the 'clientPayload' if available.
                } catch (error) {
                    throw new Error('Could not update user');
                }
            },
        });

        return NextResponse.json(jsonResponse);
    } catch (error) {
        return NextResponse.json(
            { error: (error as Error).message },
            { status: 400 },
        );
    }
}
