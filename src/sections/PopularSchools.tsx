import { Link } from 'react-router-dom';
import { schools } from '../data/schools';

export default function PopularSchools() {
  return (
    <section id="schools" className="py-20 md:py-28 bg-[#F7F4EE]">
      <div className="max-w-[1100px] mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-serif-sc text-3xl md:text-[32px] font-bold text-[#1B3A5C] mb-3">
            热门学校
          </h2>
          <p className="text-[#8A8D91] text-base">
            看看最近有哪些学校加入了 ClassBook
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {schools.map((school) => (
            <Link
              key={school.id}
              to={`/class/1`}
              className="group bg-white rounded-xl p-5 shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-[250ms] cubic-bezier(0.25,0.1,0.25,1)"
            >
              {/* School Logo Placeholder */}
              <div className="w-full h-20 bg-[#1B3A5C] rounded-lg flex items-center justify-center mb-4 group-hover:bg-[#234B73] transition-colors duration-200">
                <span className="font-serif-sc text-2xl font-bold text-white">
                  {school.logo}
                </span>
              </div>

              <h3 className="font-serif-sc text-lg font-semibold text-[#1B3A5C] mb-1 truncate">
                {school.name}
              </h3>

              <p className="text-sm text-[#8A8D91] mb-3">
                {school.province} · {school.district}
              </p>

              <p className="text-sm text-[#4A9B6B] font-medium">
                {school.classCount} 个班级 · {school.alumniCount.toLocaleString()} 位校友
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
