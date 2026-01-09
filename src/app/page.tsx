'use client';
import Image from "next/image";
import { useState } from "react";

export default function Home() {
  const [showVideo, setShowVideo] = useState(false);

  return (
    <div className="min-h-screen bg-black text-white font-sans">
      {/* Navigation */}
      <nav className="flex items-center justify-between px-8 py-6 max-w-7xl mx-auto">
        <div className="text-2xl font-bold tracking-tighter">
          <div>酒剑 游戏</div>
          <div className="text-sm font-normal text-zinc-400">9sword games</div>
        </div>
        <div className="hidden md:flex gap-8 text-sm font-medium text-zinc-400">
          <a href="#" className="hover:text-white transition-colors">游戏</a>
          <a href="#" className="hover:text-white transition-colors">工作室</a>
          <a href="#" className="hover:text-white transition-colors">招聘</a>
          <a href="#" className="hover:text-white transition-colors">新闻</a>
        </div>
        {/* <button className="bg-white text-black px-5 py-2 rounded-full font-medium hover:bg-zinc-200 transition-colors">
          登录
        </button> */}
      </nav>

      {/* Hero Section */}
      <main className="flex flex-col items-center justify-center text-center px-4 py-32 md:py-48">
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">
          铸造新世界
        </h1>
        <p className="text-xl md:text-2xl text-zinc-400 max-w-2xl mb-10">
          我们创造身临其境的游戏体验，突破想象力和技术的界限。
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-full font-bold text-lg transition-all transform hover:scale-105">
            试玩最新游戏
          </button>
          <button 
            onClick={() => setShowVideo(true)}
            className="bg-zinc-800 hover:bg-zinc-700 text-white px-8 py-4 rounded-full font-bold text-lg transition-all border border-zinc-700"
          >
            观看预告片
          </button>
        </div>
      </main>

      {/* Featured Games Section */}
      <section className="max-w-7xl mx-auto px-4 py-20">
        <h2 className="text-3xl font-bold mb-12 border-l-4 border-blue-600 pl-4">我们的游戏</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {['game1.png', 'game2.png', 'game3.png'].map((img, i) => (
            <div key={i} className="group relative aspect-video bg-zinc-900 rounded-xl overflow-hidden border border-zinc-800 hover:border-zinc-600 transition-colors cursor-pointer">
              <Image
                src={`/gamepics/${img}`}
                alt={`游戏 ${i + 1}`}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                <span className="font-bold text-lg">了解更多 &rarr;</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-900 mt-20 py-12 text-center text-zinc-500 text-sm">
        <p>&copy; 2026 酒剑网络保留所有权利。</p>
        <p className="mt-4 flex items-center justify-center gap-2">
          <Image src="/police.png" alt="公安备案" width={16} height={16} />
          沪公网安备31011402021638号
        </p>
        <p>沪ICP备2025153009号</p>
      </footer>

      {/* Video Modal */}
      {showVideo && (
        <div 
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
          onClick={() => setShowVideo(false)}
        >
          <div className="relative w-full max-w-5xl aspect-video" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={() => setShowVideo(false)}
              className="absolute -top-12 right-0 text-white hover:text-zinc-400 text-4xl font-light"
            >
              ×
            </button>
            <video
              src="/videos/trailer-td.mp4"
              controls
              autoPlay
              className="w-full h-full rounded-lg"
            >
              您的浏览器不支持视频播放。
            </video>
          </div>
        </div>
      )}
    </div>
  );
}
