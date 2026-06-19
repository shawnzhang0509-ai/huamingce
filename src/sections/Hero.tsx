import { useState } from 'react';
import { Search } from 'lucide-react';
import OrigamiCard from './OrigamiCard';
import { useCountUp } from '../hooks/useCountUp';
import { provinceCityData } from '../data/schools';

export default function Hero() {
  const [province, setProvince] = useState('');
  const [city, setCity] = useState('');
  const [schoolName, setSchoolName] = useState('');

  const schoolCount = useCountUp(12847, 2000);
  const classCount = useCountUp(156320, 2000);
  const alumniCount = useCountUp(2341890, 2000);

  const provinces = Object.keys(provinceCityData);
  const cities = province ? provinceCityData[province] || [] : [];

  const formatNumber = (num: number) => {
    return num.toLocaleString('en-US');
  };

  return (
    <section className="relative w-full min-h-[600px] lg:min-h-[680px] bg-[#1B3A5C] overflow-hidden">
      {/* 3D Origami Background */}
      <div className="absolute inset-0 z-[1]">
        <OrigamiCard />
      </div>

      {/* Overlay for text readability */}
      <div className="absolute inset-0 bg-[rgba(27,58,92,0.35)] z-[2]" />

      {/* Content */}
      <div className="relative z-[3] max-w-[1100px] mx-auto px-4 pt-32 pb-16">
        <div className="max-w-xl">
          <h1 className="font-serif-sc text-4xl md:text-[40px] font-bold text-white leading-tight mb-5">
            找回你的校园记忆
          </h1>
          <p className="text-lg text-white/80 mb-8 leading-relaxed">
            搜索你的学校，加入你的班级，重新连接那些年的同学与回忆
          </p>

          {/* Search Box */}
          <div className="bg-white rounded-lg p-2 shadow-lg mb-8">
            <div className="flex flex-col sm:flex-row gap-2">
              <select
                value={province}
                onChange={(e) => { setProvince(e.target.value); setCity(''); }}
                className="px-3 py-2.5 rounded-md border border-[#E5E2DC] text-sm text-[#2D3142] bg-white focus:outline-none focus:ring-2 focus:ring-[#4A9B6B] focus:border-transparent sm:w-[120px]"
              >
                <option value="">省份</option>
                {provinces.map((p) => (
                  <option key={p} value={p}>{p}</option>
                ))}
              </select>

              <select
                value={city}
                onChange={(e) => setCity(e.target.value)}
                disabled={!province}
                className="px-3 py-2.5 rounded-md border border-[#E5E2DC] text-sm text-[#2D3142] bg-white focus:outline-none focus:ring-2 focus:ring-[#4A9B6B] focus:border-transparent disabled:opacity-50 sm:w-[120px]"
              >
                <option value="">城市</option>
                {cities.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>

              <input
                type="text"
                placeholder="搜索学校名称..."
                value={schoolName}
                onChange={(e) => setSchoolName(e.target.value)}
                className="flex-1 px-3 py-2.5 rounded-md border border-[#E5E2DC] text-sm text-[#2D3142] placeholder:text-[#8A8D91] focus:outline-none focus:ring-2 focus:ring-[#4A9B6B] focus:border-transparent"
              />

              <button className="px-5 py-2.5 bg-[#4A9B6B] text-white rounded-md text-sm font-medium hover:bg-[#5AAF7D] hover:scale-[1.02] transition-all duration-200 flex items-center justify-center gap-2">
                <Search className="w-4 h-4" />
                <span>搜索</span>
              </button>
            </div>
          </div>

          {/* Stats */}
          <div className="flex flex-wrap gap-6 md:gap-10" ref={schoolCount.ref}>
            <div className="text-center">
              <div className="font-dm text-xl text-white font-semibold">
                {formatNumber(schoolCount.count)}
              </div>
              <div className="text-sm text-white/60 mt-1">所学校</div>
              <div className="w-full h-px bg-white/30 mt-2" />
            </div>
            <div className="text-center">
              <div className="font-dm text-xl text-white font-semibold">
                {formatNumber(classCount.count)}
              </div>
              <div className="text-sm text-white/60 mt-1">个班级</div>
              <div className="w-full h-px bg-white/30 mt-2" />
            </div>
            <div className="text-center">
              <div className="font-dm text-xl text-white font-semibold">
                {formatNumber(alumniCount.count)}
              </div>
              <div className="text-sm text-white/60 mt-1">位校友</div>
              <div className="w-full h-px bg-white/30 mt-2" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
