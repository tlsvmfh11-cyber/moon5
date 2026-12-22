import { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { cn } from '../../lib/utils';
import { Link, useRoute, type RoutePath } from '../../lib/router';

const navLinks: { name: string; to: RoutePath }[] = [
  { name: '홈', to: '/' },
  { name: '가격·주대', to: '/price' },
  { name: '시스템·룸', to: '/system' },
  { name: '1인 방문', to: '/solo' },
  { name: '단체·접대', to: '/group' },
  { name: '방문후기', to: '/reviews' },
  { name: '위치·영업시간', to: '/location' },
  { name: 'FAQ', to: '/faq' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { path } = useRoute();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header>
      <nav
        aria-label="주요 메뉴"
        className={cn(
          'fixed top-0 w-full z-50 transition-all duration-300 border-b',
          scrolled || path !== '/'
            ? 'bg-holo-black/90 backdrop-blur-md border-white/10 py-3'
            : 'bg-transparent border-transparent py-5'
        )}
      >
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <Link to="/" aria-label="강남 달토 홈으로 이동" className="text-2xl font-bold tracking-tighter">
            DALTO<span className="text-neon-cyan">.5</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-6 lg:gap-7">
            {navLinks.map((link) => {
              const isActive = path === link.to;
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  aria-current={isActive ? 'page' : undefined}
                  className={cn(
                    'transition-colors text-sm font-medium tracking-wide',
                    isActive ? 'text-neon-cyan font-bold' : 'text-gray-300 hover:text-neon-cyan'
                  )}
                >
                  {link.name}
                </Link>
              );
            })}
            <a
              href="tel:01023033778"
              className="flex items-center gap-2 px-5 py-2 rounded-full border border-neon-cyan/50 text-neon-cyan hover:bg-neon-cyan hover:text-black transition-all duration-300"
            >
              <Phone size={16} />
              <span className="font-bold">010.2303.3778</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            aria-label={isOpen ? '메뉴 닫기' : '메뉴 열기'}
            aria-expanded={isOpen}
            className="md:hidden text-white p-1"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Menu Overlay */}
        {isOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-holo-black/95 backdrop-blur-xl border-b border-white/10 p-6 flex flex-col gap-3">
            {navLinks.map((link) => {
              const isActive = path === link.to;
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  aria-current={isActive ? 'page' : undefined}
                  className={cn(
                    'text-lg font-medium text-center py-2.5 border-b border-white/5 last:border-0',
                    isActive ? 'text-neon-cyan font-bold' : 'text-gray-200'
                  )}
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </Link>
              );
            })}
          </div>
        )}
      </nav>
    </header>
  );
}
