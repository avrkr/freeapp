'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Play, Globe, Shield, Zap } from 'lucide-react';

export default function Home() {
  return (
    <div className="relative isolate overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80">
        <div className="relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-[#ff80b5] to-[#9089fc] opacity-20 sm:left-[calc(50%-30rem)] sm:w-[72.1875rem]"></div>
      </div>

      <div className="mx-auto max-w-7xl px-6 pb-24 pt-10 sm:pb-32 lg:flex lg:px-8 lg:pt-40">
        <div className="mx-auto max-w-2xl flex-shrink-0 lg:mx-0 lg:max-w-xl lg:pt-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="mt-24 sm:mt-32 lg:mt-16">
              <span className="rounded-full bg-indigo-500/10 px-3 py-1 text-sm font-semibold leading-6 text-indigo-400 ring-1 ring-inset ring-indigo-500/20">
                What's new: Global Streaming
              </span>
            </div>
            <h1 className="mt-10 text-4xl font-bold tracking-tight text-white sm:text-6xl">
              Share your vision with the <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">entire world</span>
            </h1>
            <p className="mt-6 text-lg leading-8 text-gray-300">
              Lumina is a premium video sharing platform designed for creators who value quality, speed, and security. Upload, manage, and share your content globally in seconds.
            </p>
            <div className="mt-10 flex items-center gap-x-6">
              <Link href="/signup" className="btn-primary flex items-center gap-2">
                <Play className="w-4 h-4" /> Start Uploading
              </Link>
              <Link href="/login" className="text-sm font-semibold leading-6 text-white hover:text-indigo-400 transition-colors">
                Sign In <span aria-hidden="true">→</span>
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Feature Grid */}
        <div className="mx-auto mt-16 flex max-w-2xl sm:mt-24 lg:ml-10 lg:mr-0 lg:mt-0 lg:max-w-none lg:flex-none xl:ml-32">
          <div className="max-w-3xl flex-none sm:max-w-5xl lg:max-w-none">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              {[
                { icon: Globe, title: 'Global CDN', desc: 'Your videos are served from the edge for blazing fast speeds.' },
                { icon: Shield, title: 'Secure Storage', desc: 'Powered by Vercel Blob for enterprise-grade reliability.' },
                { icon: Zap, title: 'Instant Sharing', desc: 'Generate public links and share with anyone, anywhere.' },
                { icon: Play, title: 'HD Playback', desc: 'Seamless streaming support for all modern devices.' },
              ].map((feature, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.1 }}
                  className="glass-card p-6 hover:border-indigo-500/50 transition-colors"
                >
                  <div className="w-10 h-10 bg-indigo-500/20 rounded-lg flex items-center justify-center mb-4">
                    <feature.icon className="w-6 h-6 text-indigo-400" />
                  </div>
                  <h3 className="text-lg font-semibold text-white">{feature.title}</h3>
                  <p className="mt-2 text-gray-400 text-sm leading-relaxed">{feature.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
