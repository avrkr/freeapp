'use client';

import { useEffect, useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { motion } from 'framer-motion';
import axios from 'axios';
import { Play, Calendar, Trash2, Share2, Eye } from 'lucide-react';
import Link from 'next/link';
import toast from 'react-hot-toast';

interface Video {
    _id: string;
    title: string;
    description: string;
    videoUrl: string;
    size: number;
    createdAt: string;
}

export default function Dashboard() {
    const { user, loading: authLoading } = useAuth();
    const [videos, setVideos] = useState<Video[]>([]);
    const [loading, setLoading] = useState(true);

    const fetchVideos = async () => {
        try {
            const { data } = await axios.get('/api/videos/user');
            setVideos(data.videos);
        } catch (error) {
            console.error('Error fetching videos', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (user) {
            fetchVideos();
        }
    }, [user]);

    const handleDelete = async (id: string) => {
        if (!confirm('Are you sure you want to delete this video?')) return;
        try {
            await axios.delete(`/api/videos/${id}`);
            setVideos(videos.filter(v => v._id !== id));
            toast.success('Video deleted');
        } catch (error) {
            toast.error('Failed to delete video');
        }
    };

    const copyToClipboard = (id: string) => {
        const url = `${window.location.origin}/video/${id}`;
        navigator.clipboard.writeText(url);
        toast.success('Public link copied!');
    };

    if (authLoading || loading) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <div className="w-8 h-8 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
            </div>
        );
    }

    if (!user) return null;

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="flex justify-between items-end mb-12">
                <div>
                    <h1 className="text-4xl font-bold">Your Studio</h1>
                    <p className="text-gray-400 mt-2">Manage and share your creative work</p>
                </div>
                <Link href="/upload" className="btn-primary">
                    Upload New Video
                </Link>
            </div>

            {videos.length === 0 ? (
                <div className="glass-card p-20 text-center">
                    <div className="mb-6 inline-block p-4 bg-white/5 rounded-full">
                        <Play className="w-12 h-12 text-gray-500" />
                    </div>
                    <h2 className="text-2xl font-semibold mb-2">No videos yet</h2>
                    <p className="text-gray-400 mb-8">Start your journey by uploading your first video.</p>
                    <Link href="/upload" className="text-indigo-400 font-medium hover:text-indigo-300 transition-colors">
                        Go to Upload Page →
                    </Link>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {videos.map((video, i) => (
                        <motion.div
                            key={video._id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                            className="glass-card overflow-hidden group border-white/5 hover:border-indigo-500/30 transition-all duration-300"
                        >
                            <div className="aspect-video bg-black/50 relative overflow-hidden group-hover:brightness-75 transition-all">
                                <video src={video.videoUrl} className="w-full h-full object-cover" />
                                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                    <Link href={`/video/${video._id}`} className="p-4 bg-white/10 backdrop-blur-md rounded-full text-white hover:scale-110 transition-transform">
                                        <Play className="w-8 h-8 fill-current" />
                                    </Link>
                                </div>
                            </div>
                            <div className="p-6">
                                <h3 className="text-xl font-bold truncate mb-2">{video.title}</h3>
                                <p className="text-gray-400 text-sm line-clamp-2 mb-4 h-10">{video.description}</p>
                                <div className="flex items-center text-xs text-gray-500 space-x-4 mb-6">
                                    <span className="flex items-center gap-1">
                                        <Calendar className="w-3 h-3" /> {new Date(video.createdAt).toLocaleDateString()}
                                    </span>
                                    <span className="bg-white/5 px-2 py-1 rounded">
                                        {(video.size / (1024 * 1024)).toFixed(2)} MB
                                    </span>
                                </div>
                                <div className="flex justify-between gap-3">
                                    <Link href={`/video/${video._id}`} className="flex-1 flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 py-2 rounded-lg transition-colors text-sm font-medium">
                                        <Eye className="w-4 h-4" /> View
                                    </Link>
                                    <button
                                        onClick={() => copyToClipboard(video._id)}
                                        className="flex-1 flex items-center justify-center gap-2 bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-400 py-2 rounded-lg transition-colors text-sm font-medium"
                                    >
                                        <Share2 className="w-4 h-4" /> Share
                                    </button>
                                    <button
                                        onClick={() => handleDelete(video._id)}
                                        className="p-2 border border-red-500/20 text-red-400 hover:bg-red-500/10 rounded-lg transition-colors"
                                    >
                                        <Trash2 className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            )}
        </div>
    );
}
