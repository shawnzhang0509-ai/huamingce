import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { BookOpen, Menu, X } from 'lucide-react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  const isHome = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: '搜索学校', href: isHome ? '#schools' : '/#schools' },
    { label: '热门班级', href: isHome ? '#classes' : '/#classes' },
    { label: '校园记忆', href: isHome ? '#features' : '/#features' },
    { label: '关于我们', href: isHome ? '#about' : '/#about' },
  ];

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    if (href.startsWith('#')) {
      const el = document.querySelector(href);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 h-16 transition-all duration-300 ${
        scrolled
          ? 'bg-[rgba(247,244,238,0.95)] backdrop-blur-xl border-b border-[#E5E2DC]'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-[1100px] mx-auto px-4 h-full flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <BookOpen className="w-7 h-7 text-[#1B3A5C] transition-transform duration-200 group-hover:scale-105" />
          <span className="font-serif-sc text-xl font-bold text-[#1B3A5C]">ClassBook</span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(link.href);
              }}
              className="text-[15px] text-[#2D3142] hover:text-[#1B3A5C] transition-colors duration-200 relative after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[2px] after:bg-[#4A9B6B] after:transition-all after:duration-200 hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-4">
          <button className="text-[15px] text-[#1B3A5C] hover:text-[#234B73] transition-colors duration-200">
            登录
          </button>
          <button className="text-[15px] px-5 py-2 bg-[#4A9B6B] text-white rounded-lg hover:bg-[#5AAF7D] hover:scale-[1.02] transition-all duration-200">
            注册
          </button>
        </div>

        <button
          className="md:hidden p-2"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? (
            <X className="w-6 h-6 text-[#1B3A5C]" />
          ) : (
            <Menu className="w-6 h-6 text-[#1B3A5C]" />
          )}
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden absolute top-16 left-0 right-0 bg-[rgba(247,244,238,0.98)] backdrop-blur-xl border-b border-[#E5E2DC] py-4 px-4">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(link.href);
              }}
              className="block py-3 text-[15px] text-[#2D3142] hover:text-[#1B3A5C] border-b border-[#E5E2DC] last:border-0"
            >
              {link.label}
            </a>
          ))}
          <div className="flex gap-4 mt-4">
            <button className="flex-1 py-2 text-center text-[#1B3A5C] border border-[#1B3A5C] rounded-lg">
              登录
            </button>
            <button className="flex-1 py-2 text-center bg-[#4A9B6B] text-white rounded-lg">
              注册
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
