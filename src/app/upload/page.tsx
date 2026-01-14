'use client';

import { useState, useRef } from 'react';
import { useAuth } from '@/context/AuthContext';
import { motion } from 'framer-motion';
import { upload } from '@vercel/blob/client';
import axios from 'axios';
import { Upload, FileVideo, CheckCircle, Loader2, X } from 'lucide-react';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';

export default function UploadPage() {
    const { user } = useAuth();
    const router = useRouter();
    const [file, setFile] = useState<File | null>(null);
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [uploading, setUploading] = useState(false);
    const [progress, setProgress] = useState(0);
    const [dragActive, setDragActive] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleDrag = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === 'dragenter' || e.type === 'dragover') {
            setDragActive(true);
        } else if (e.type === 'dragleave') {
            setDragActive(false);
        }
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false);
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            setFile(e.dataTransfer.files[0]);
        }
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setFile(e.target.files[0]);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!file || !title) return;

        setUploading(true);
        try {
            // 1. Upload to Vercel Blob
            const newBlob = await upload(file.name, file, {
                access: 'public',
                handleUploadUrl: '/api/videos/upload',
                onUploadProgress: (progressEvent: { percentage: number }) => {
                    setProgress(progressEvent.percentage);
                }
            });

            // 2. Save metadata to MongoDB
            await axios.post('/api/videos/save', {
                title,
                description,
                videoUrl: newBlob.url,
                size: file.size,
                mimeType: file.type,
            });

            toast.success('Video uploaded successfully!');
            router.push('/dashboard');
        } catch (error: any) {
            console.error(error);
            toast.error('Upload failed');
        } finally {
            setUploading(false);
        }
    };

    if (!user) return null;

    return (
        <div className="max-w-4xl mx-auto px-4 py-12">
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="glass-card p-10"
            >
                <div className="mb-8">
                    <h1 className="text-3xl font-bold">Upload Your Video</h1>
                    <p className="text-gray-400 mt-2">Shared your story with the world in high definition.</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-8">
                    <div
                        onDragEnter={handleDrag}
                        onDragLeave={handleDrag}
                        onDragOver={handleDrag}
                        onDrop={handleDrop}
                        className={`relative border-2 border-dashed rounded-2xl p-12 text-center transition-all cursor-pointer bg-white/5 ${dragActive ? 'border-indigo-500 bg-indigo-500/10' : 'border-white/10 hover:border-white/20'
                            }`}
                        onClick={() => fileInputRef.current?.click()}
                    >
                        <input
                            type="file"
                            ref={fileInputRef}
                            className="hidden"
                            accept="video/*"
                            onChange={handleFileChange}
                        />
                        {file ? (
                            <div className="flex flex-col items-center">
                                <FileVideo className="w-16 h-16 text-indigo-400 mb-4" />
                                <span className="text-lg font-medium text-white">{file.name}</span>
                                <span className="text-sm text-gray-400">{(file.size / (1024 * 1024)).toFixed(2)} MB</span>
                                <button
                                    onClick={(e) => { e.stopPropagation(); setFile(null); }}
                                    className="mt-4 text-red-400 hover:text-red-300 flex items-center gap-1 text-sm font-medium"
                                >
                                    <X className="w-4 h-4" /> Remove
                                </button>
                            </div>
                        ) : (
                            <div className="flex flex-col items-center">
                                <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mb-4">
                                    <Upload className="w-8 h-8 text-gray-400" />
                                </div>
                                <p className="text-xl font-medium">Click to upload or drag and drop</p>
                                <p className="text-sm text-gray-500 mt-2">Supports MP4, WebM, and MOV up to 100MB</p>
                            </div>
                        )}
                    </div>

                    <div className="space-y-6">
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-400 uppercase tracking-wider">Video Title</label>
                            <input
                                type="text"
                                required
                                className="w-full bg-white/5 border border-white/10 rounded-xl py-4 px-6 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all text-xl"
                                placeholder="Enter a descriptive title"
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-400 uppercase tracking-wider">Description</label>
                            <textarea
                                rows={4}
                                className="w-full bg-white/5 border border-white/10 rounded-xl py-4 px-6 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all"
                                placeholder="Tell your viewers what your video is about"
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                            />
                        </div>
                    </div>

                    {uploading && (
                        <div className="space-y-3">
                            <div className="flex justify-between text-sm mb-1">
                                <span>Uploading...</span>
                                <span>{Math.round(progress)}%</span>
                            </div>
                            <div className="w-full bg-white/10 rounded-full h-2 overflow-hidden">
                                <motion.div
                                    initial={{ width: 0 }}
                                    animate={{ width: `${progress}%` }}
                                    className="bg-indigo-500 h-full"
                                />
                            </div>
                        </div>
                    )}

                    <button
                        type="submit"
                        disabled={uploading || !file || !title}
                        className={`w-full py-4 rounded-xl flex items-center justify-center gap-3 text-lg font-bold transition-all ${uploading || !file || !title
                            ? 'bg-white/5 text-gray-500 cursor-not-allowed'
                            : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg shadow-indigo-500/20'
                            }`}
                    >
                        {uploading ? (
                            <>
                                <Loader2 className="w-6 h-6 animate-spin" />
                                Processing...
                            </>
                        ) : (
                            <>
                                <CheckCircle className="w-6 h-6" />
                                Publish Video
                            </>
                        )}
                    </button>
                </form>
            </motion.div>
        </div>
    );
}
