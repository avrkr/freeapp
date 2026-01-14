'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import axios from 'axios';
import { User, Calendar, Share2, Download, Play, Info } from 'lucide-react';
import toast from 'react-hot-toast';
import { useParams } from 'next/navigation';

interface Video {
    _id: string;
    title: string;
    description: string;
    videoUrl: string;
    size: number;
    createdAt: string;
    owner: {
        name: string;
    };
}

export default function VideoPage() {
    const { id } = useParams();
    const [video, setVideo] = useState<Video | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (id) {
            axios.get(`/api/videos/${id}`)
                .then(({ data }) => setVideo(data.video))
                .catch(() => toast.error('Video not found'))
                .finally(() => setLoading(false));
        }
    }, [id]);

    const handleShare = () => {
        navigator.clipboard.writeText(window.location.href);
        toast.success('Link copied to clipboard!');
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <div className="w-12 h-12 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
            </div>
        );
    }

    if (!video) {
        return (
            <div className="text-center py-24">
                <h1 className="text-4xl font-bold mb-4">404</h1>
                <p className="text-gray-400">Video not found or has been removed.</p>
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto px-4 py-8">
            <div className="flex flex-col lg:flex-row gap-8">
                {/* Main Player Area */}
                <div className="flex-1">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="glass-card overflow-hidden shadow-2xl bg-black"
                    >
                        <div className="aspect-video bg-black relative">
                            <video
                                src={video.videoUrl}
                                controls
                                autoPlay
                                className="w-full h-full"
                                poster="/placeholder-video.png"
                            />
                        </div>
                    </motion.div>

                    <div className="mt-8">
                        <h1 className="text-3xl font-bold mb-4 uppercase tracking-tight">{video.title}</h1>

                        <div className="flex flex-wrap items-center justify-between gap-4 p-6 glass-card border-white/5">
                            <div className="flex items-center space-x-4">
                                <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center font-bold text-xl">
                                    {video.owner.name.charAt(0)}
                                </div>
                                <div>
                                    <p className="font-semibold text-lg">{video.owner.name}</p>
                                    <p className="text-sm text-gray-500">Creator</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-3">
                                <button
                                    onClick={handleShare}
                                    className="flex items-center gap-2 bg-white/5 hover:bg-white/10 px-5 py-2.5 rounded-full transition-all font-medium border border-white/10"
                                >
                                    <Share2 className="w-4 h-4" /> Share
                                </button>
                                <a
                                    href={video.videoUrl}
                                    download
                                    target="_blank"
                                    className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 px-6 py-2.5 rounded-full transition-all font-medium"
                                >
                                    <Download className="w-4 h-4" /> Download
                                </a>
                            </div>
                        </div>

                        <div className="mt-8 glass-card p-8">
                            <div className="flex items-center gap-2 text-indigo-400 font-semibold mb-4">
                                <Info className="w-5 h-5" /> Video Description
                            </div>
                            <p className="text-gray-300 leading-relaxed whitespace-pre-wrap">
                                {video.description || "No description provided."}
                            </p>

                            <div className="mt-8 pt-8 border-t border-white/5 grid grid-cols-2 sm:grid-cols-4 gap-6">
                                <div>
                                    <p className="text-gray-500 text-xs uppercase font-bold mb-1">Uploaded On</p>
                                    <p className="text-sm">{new Date(video.createdAt).toLocaleDateString()}</p>
                                </div>
                                <div>
                                    <p className="text-gray-500 text-xs uppercase font-bold mb-1">File Size</p>
                                    <p className="text-sm">{(video.size / (1024 * 1024)).toFixed(2)} MB</p>
                                </div>
                                <div>
                                    <p className="text-gray-500 text-xs uppercase font-bold mb-1">Format</p>
                                    <p className="text-sm">Video Stream</p>
                                </div>
                                <div>
                                    <p className="text-gray-500 text-xs uppercase font-bold mb-1">Quality</p>
                                    <p className="text-sm flex items-center gap-1 text-green-400 font-medium">
                                        <CheckCircle className="w-3 h-3" /> Original
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Sidebar / Recommended (Mockup) */}
                <div className="w-full lg:w-96 space-y-6">
                    <h2 className="text-xl font-bold flex items-center gap-2">
                        <Play className="w-5 h-5 text-indigo-400" /> Discover More
                    </h2>
                    {[1, 2, 3].map((i) => (
                        <div key={i} className="glass-card p-4 flex gap-4 opacity-50 cursor-not-allowed">
                            <div className="w-32 h-20 bg-white/5 rounded-lg flex-shrink-0" />
                            <div className="flex-1">
                                <div className="h-4 bg-white/10 rounded w-full mb-2" />
                                <div className="h-3 bg-white/10 rounded w-2/3" />
                            </div>
                        </div>
                    ))}
                    <p className="text-xs text-gray-600 text-center italic">Personalized recommendations coming soon</p>
                </div>
            </div>
        </div>
    );
}

function CheckCircle({ className }: { className?: string }) {
    return (
        <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
        </svg>
    );
}
