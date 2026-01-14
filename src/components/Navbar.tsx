'use client';

import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { Video, LogOut, User, PlusCircle } from 'lucide-react';

const Navbar = () => {
    const { user, logout } = useAuth();

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-black/40 backdrop-blur-md border-b border-white/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    <div className="flex items-center">
                        <Link href="/" className="flex items-center space-x-2 group">
                            <div className="p-2 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg group-hover:scale-110 transition-transform">
                                <Video className="w-6 h-6 text-white" />
                            </div>
                            <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
                                Lumina
                            </span>
                        </Link>
                    </div>

                    <div className="hidden md:block">
                        <div className="ml-10 flex items-baseline space-x-4">
                            {user ? (
                                <>
                                    <Link href="/dashboard" className="text-gray-300 hover:text-white px-3 py-2 rounded-md text-sm font-medium transition-colors">
                                        Dashboard
                                    </Link>
                                    <Link href="/upload" className="flex items-center space-x-1 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-full text-sm font-medium transition-all hover:shadow-[0_0_15px_rgba(79,70,229,0.4)]">
                                        <PlusCircle className="w-4 h-4" />
                                        <span>Upload</span>
                                    </Link>
                                    <div className="flex items-center space-x-4 ml-4 pl-4 border-l border-white/10">
                                        <div className="flex items-center space-x-2 text-gray-300">
                                            <User className="w-4 h-4" />
                                            <span className="text-sm font-medium">{user.name}</span>
                                        </div>
                                        <button
                                            onClick={logout}
                                            className="text-gray-400 hover:text-red-400 p-2 rounded-full hover:bg-red-400/10 transition-all"
                                        >
                                            <LogOut className="w-5 h-5" />
                                        </button>
                                    </div>
                                </>
                            ) : (
                                <>
                                    <Link href="/login" className="text-gray-300 hover:text-white px-3 py-2 rounded-md text-sm font-medium">
                                        Login
                                    </Link>
                                    <Link href="/signup" className="bg-white text-black hover:bg-gray-200 px-6 py-2 rounded-full text-sm font-medium transition-colors">
                                        Get Started
                                    </Link>
                                </>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
