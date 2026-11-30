import { ArrowDownRight, ArrowRight } from 'lucide-react';
import { useState } from 'react';

const HERO_IMAGE = '/src/assets/images/virgie_hero_portrait_1796015347125.jpg';

export function HeroSection() {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="beranda"
      className="border-b border-[#F5D6E0] bg-gradient-to-b from-[#FFF7FA] via-white to-white"
    >
      <div className="mx-auto max-w-6xl px-4 pb-12 pt-10 sm:px-6 sm:pt-14 lg:px-8 lg:pb-16 lg:pt-16">
        {/* Split Hero */}
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Introduction */}
          <div className="flex flex-col justify-between lg:col-span-7 lg:py-4">
            <div>
              <p className="text-xs font-medium tracking-wide text-[#A62252] sm:text-sm">
                Humas dan Komunikasi Digital · Universitas Negeri Jakarta
              </p>

              <h1 className="mt-4 max-w-2xl text-4xl font-bold tracking-tight text-[#23191D] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
                Virgie Issabel
              </h1>

              <p className="mt-4 font-serif text-xl italic text-[#7D4B5D] sm:text-2xl">
                Merancang komunikasi digital yang empatik, terstruktur, dan terukur.
              </p>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-[#574249]">
                Saya adalah mahasiswa Program Studi Humas dan Komunikasi Digital di
                Universitas Negeri Jakarta (UNJ). Fokus saya memadukan kepekaan
                hubungan masyarakat dengan ketelitian analisis data—mulai dari memahami
                perilaku audiens, menyusun jadwal publikasi yang presisi, hingga
                mengevaluasi performa konten secara berkelanjutan.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#karya"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#C92A63] px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#AE2154] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C92A63]"
              >
                <span>Jelajahi Karya & Alur Kerja</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#tentang"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-[#F2CAD7] bg-white px-5 py-2.5 text-sm font-medium text-[#23191D] whitespace-nowrap shrink-0 transition-colors hover:bg-[#FDE8EE] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C92A63]"
              >
                <span>Kenal Lebih Dekat</span>
                <ArrowRight className="h-4 w-4 text-[#A62252]" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Column: Portrait Visual Container */}
          <div className="lg:col-span-5">
            <div className="relative h-full min-h-[340px] overflow-hidden rounded-2xl border border-[#F3D2DD] bg-[#FDE8EE] sm:min-h-[420px]">
              {!imgError ? (
                <img
                  src={HERO_IMAGE}
                  alt="Potret Virgie Issabel, mahasiswa Humas dan Komunikasi Digital Universitas Negeri Jakarta"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover object-top lg:h-full"
                />
              ) : (
                <div className="flex h-full min-h-[340px] flex-col items-center justify-center bg-gradient-to-br from-[#FDE8EE] to-[#FAD2DF] p-8 text-center">
                  <span className="font-serif text-4xl font-semibold text-[#8F1D48]">VI</span>
                  <p className="mt-2 text-sm font-medium text-[#574249]">
                    Virgie Issabel · Humas & Komunikasi Digital UNJ
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Full-Width Summary Strip Below Hero Split */}
        <div className="mt-10 grid grid-cols-1 divide-y divide-[#F5D6E0] rounded-2xl border border-[#F5D6E0] bg-[#FFF9FB] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          <div className="p-5 sm:p-6">
            <p className="text-xs font-medium text-[#8C6D77]">Latar Belakang Akademik</p>
            <p className="mt-1.5 text-sm font-semibold text-[#23191D] sm:text-base">
              Humas & Komunikasi Digital UNJ
            </p>
          </div>
          <div className="p-5 sm:p-6">
            <p className="text-xs font-medium text-[#8C6D77]">Fokus Kompetensi</p>
            <p className="mt-1.5 text-sm font-semibold text-[#23191D] sm:text-base">
              Analisis Audiens · Penjadwalan · Evaluasi
            </p>
          </div>
          <div className="p-5 sm:p-6">
            <p className="text-xs font-medium text-[#8C6D77]">Prinsip Kerja</p>
            <p className="mt-1.5 text-sm font-semibold text-[#23191D] sm:text-base">
              Pesan Jelas, Jadwal Terukur, Iterasi Rutin
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
