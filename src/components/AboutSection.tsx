import { useState } from 'react';

const WORKSPACE_IMAGE = '/src/assets/images/virgie_workspace_editorial_1796015346497.jpg';

const ABOUT_PILLARS = [
  {
    number: '01',
    title: 'Membaca Konteks Audiens',
    desc: 'Setiap strategi dimulai dari memahami siapa yang diajak bicara, apa kebutuhan informasinya, dan kapan mereka paling siap menyimak.',
  },
  {
    number: '02',
    title: 'Menjaga Konsistensi Ritme',
    desc: 'Perencanaan konten bukan sekadar mengisi kalender, melainkan menjaga keseimbangan pilar pesan, variasi format, dan ketepatan waktu unggah.',
  },
  {
    number: '03',
    title: 'Belajar dari Respons Nyata',
    desc: 'Angka jangkauan dan sentimen komentar menjadi cermin objektif untuk memperbaiki kualitas komunikasi pada siklus publikasi berikutnya.',
  },
];

export function AboutSection() {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="tentang" className="border-b border-[#F5D6E0] bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Workspace Photo */}
          <div className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-[#F5D6E0] bg-[#FFF8FA]">
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#FDE8EE] lg:aspect-auto lg:flex-1">
                {!imgError ? (
                  <img
                    src={WORKSPACE_IMAGE}
                    alt="Meja kerja perencanaan strategi komunikasi digital Virgie Issabel"
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full min-h-[240px] items-center justify-center bg-gradient-to-br from-[#FDE8EE] to-white p-6 text-center">
                    <p className="text-sm font-medium text-[#6B545C]">
                      Perencanaan Konten & Riset Audiens
                    </p>
                  </div>
                )}
              </div>
              <div className="border-t border-[#F5D6E0] bg-white px-5 py-3.5 text-xs text-[#6B545C]">
                <span>Ruang Strategi</span>
                <span aria-hidden="true" className="mx-2">
                  ·
                </span>
                <span>Kalender Editorial & Analisis Performa</span>
              </div>
            </div>
          </div>

          {/* Right: Editorial Bio */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <p className="text-xs font-semibold tracking-wide text-[#C92A63]">
              Tentang Saya
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#23191D] sm:text-3xl">
              Menjembatani kepekaan humas dengan disiplin data komunikasi digital.
            </h2>

            <div className="mt-5 space-y-4 text-base leading-relaxed text-[#574249]">
              <p>
                Sebagai mahasiswa Humas dan Komunikasi Digital di Universitas Negeri
                Jakarta, saya memandang konten digital bukan sekadar materi visual yang
                diunggah secara acak. Di balik setiap unggahan yang efektif, terdapat
                riset audiens yang cermat, pilihan kata yang membangun kepercayaan, dan
                ketepatan waktu distribusi.
              </p>
              <p>
                Ketertarikan utama saya berada pada alur kerja strategis di balik layar:
                memetakan karakteristik audiens, merancang jadwal tayang yang terukur,
                serta memantau bagaimana publik merespons pesan tersebut untuk terus
                disempurnakan.
              </p>
            </div>

            {/* 3 Unboxed Pillars separated by hairlines */}
            <div className="mt-8 divide-y divide-[#F5D6E0] border-t border-b border-[#F5D6E0]">
              {ABOUT_PILLARS.map((pillar) => (
                <div
                  key={pillar.number}
                  className="grid grid-cols-1 gap-2 py-4 sm:grid-cols-12 sm:items-baseline sm:gap-4"
                >
                  <span className="font-mono text-xs font-medium tabular-nums text-[#C92A63] sm:col-span-1">
                    {pillar.number}.
                  </span>
                  <h3 className="text-sm font-semibold text-[#23191D] sm:col-span-4">
                    {pillar.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#574249] sm:col-span-7">
                    {pillar.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
