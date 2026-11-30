import { Menu, X } from 'lucide-react';
import { useState } from 'react';

const NAV_LINKS = [
  { href: '#tentang', label: 'Tentang' },
  { href: '#keahlian', label: 'Keahlian' },
  { href: '#karya', label: 'Karya' },
  { href: '#kontak', label: 'Kontak' },
];

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#F5D6E0] bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#beranda"
          className="whitespace-nowrap shrink-0 text-base font-bold tracking-tight text-[#23191D] transition-colors hover:text-[#C92A63] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C92A63] sm:text-lg"
        >
          Virgie Issabel
        </a>

        {/* Zone 2: Clean Single-Line Nav Links (Desktop) */}
        <nav
          aria-label="Navigasi utama"
          className="hidden items-center gap-7 text-sm font-medium text-[#6B545C] md:flex"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap shrink-0 py-1 underline-offset-4 transition-colors hover:text-[#23191D] hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C92A63]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 Primary CTA + Mobile Toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href="#kontak"
            className="hidden min-h-[40px] items-center justify-center rounded-lg bg-[#C92A63] px-4 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#AE2154] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C92A63] sm:inline-flex"
          >
            Hubungi Saya
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#F3D2DD] bg-[#FFF8FA] text-[#23191D] transition-colors hover:bg-[#FDE8EE] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C92A63] md:hidden"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-[#F5D6E0] bg-white px-4 py-4 md:hidden">
          <nav aria-label="Navigasi mobile" className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleLinkClick}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-sm font-medium text-[#23191D] transition-colors hover:bg-[#FDE8EE]"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#kontak"
              onClick={handleLinkClick}
              className="mt-2 flex min-h-[44px] items-center justify-center rounded-lg bg-[#C92A63] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#AE2154]"
            >
              Hubungi Saya
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
