import { Link } from 'react-router-dom';
import { Users, Clock, ChevronRight } from 'lucide-react';
import { recentClasses } from '../data/schools';

export default function RecentClasses() {
  return (
    <section id="classes" className="py-20 md:py-28 bg-[#F7F4EE]">
      <div className="max-w-[1100px] mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-serif-sc text-3xl md:text-[32px] font-bold text-[#1B3A5C] mb-3">
            最近活跃的班级
          </h2>
          <p className="text-[#8A8D91] text-base">
            看看哪些班级最近有新动态
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {recentClasses.map((cls) => (
            <Link
              key={cls.id}
              to={`/class/${cls.id}`}
              className="group flex bg-white rounded-xl shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-[250ms] overflow-hidden"
            >
              {/* Active indicator bar */}
              <div className="w-1 bg-[#4A9B6B] flex-shrink-0" />

              <div className="flex-1 p-5">
                <h3 className="font-serif-sc text-lg font-semibold text-[#1B3A5C] mb-1 group-hover:text-[#234B73] transition-colors">
                  {cls.name}
                </h3>

                <p className="text-sm text-[#8A8D91] mb-3">
                  {cls.schoolName}
                </p>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="flex items-center gap-1 text-sm text-[#8A8D91]">
                      <Users className="w-3.5 h-3.5" />
                      {cls.memberCount} 人
                    </span>
                  </div>

                  <ChevronRight className="w-4 h-4 text-[#8A8D91] group-hover:text-[#4A9B6B] group-hover:translate-x-1 transition-all" />
                </div>

                <div className="flex items-center gap-1.5 mt-3 pt-3 border-t border-[#E5E2DC]">
                  <Clock className="w-3 h-3 text-[#4A9B6B]" />
                  <span className="text-xs text-[#4A9B6B]">
                    {cls.recentActivity}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
