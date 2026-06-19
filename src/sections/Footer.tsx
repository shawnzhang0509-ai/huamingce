import { Link } from 'react-router-dom';
import { BookOpen } from 'lucide-react';

export default function Footer() {
  return (
    <footer id="about" className="bg-[#1B3A5C] text-white">
      <div className="max-w-[1100px] mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center gap-2 mb-4">
              <BookOpen className="w-7 h-7 text-white" />
              <span className="font-serif-sc text-xl font-bold">ClassBook</span>
            </Link>
            <p className="text-white/70 text-sm leading-relaxed">
              中国人的数字校友录，帮你重新找回失联的同学、老师和校园回忆。
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-serif-sc text-base font-semibold mb-4">快速链接</h4>
            <ul className="space-y-2.5">
              {['搜索学校', '热门班级', '校园记忆', '隐私政策', '使用条款'].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="text-sm text-white/70 hover:text-white transition-colors duration-200"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-serif-sc text-base font-semibold mb-4">联系我们</h4>
            <p className="text-sm text-white/70 mb-2">
              邮箱: hello@classbook.cn
            </p>
            <p className="text-sm text-white/70 mb-4">
              微信: ClassBookOfficial
            </p>
            <div className="flex gap-3">
              {['微博', '微信', 'QQ'].map((social) => (
                <span
                  key={social}
                  className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-xs text-white/80 hover:bg-white/20 hover:text-white transition-all duration-200 cursor-pointer"
                >
                  {social[0]}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-white/10">
        <div className="max-w-[1100px] mx-auto px-4 py-5">
          <p className="text-center text-sm text-white/50">
            &copy; 2025 ClassBook. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
