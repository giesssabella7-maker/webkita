import { BarChart3, CalendarClock, Users } from 'lucide-react';
import { useState } from 'react';
import { SKILLS_DATA, type SkillItem } from '../data/portfolioData';

const SKILL_ICONS: Record<SkillItem['id'], typeof Users> = {
  audiens: Users,
  penjadwalan: CalendarClock,
  monitoring: BarChart3,
};

export function SkillsSection() {
  const [activeSkillId, setActiveSkillId] = useState<SkillItem['id']>('audiens');
  const activeSkill =
    SKILLS_DATA.find((item) => item.id === activeSkillId) ?? SKILLS_DATA[0];

  return (
    <section
      id="keahlian"
      className="border-b border-[#F5D6E0] bg-[#FFF8FA] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wide text-[#C92A63]">
            Keahlian Utama
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#23191D] sm:text-3xl">
            Tiga pilar kerja dalam pengelolaan komunikasi digital.
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#574249]">
            Pilih salah satu keahlian di bawah ini untuk melihat metode kerja dan hasil
            nyata yang biasa saya susun.
          </p>
        </div>

        {/* Interactive 3-Card Selector */}
        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
          {SKILLS_DATA.map((skill) => {
            const Icon = SKILL_ICONS[skill.id];
            const isActive = skill.id === activeSkillId;

            return (
              <button
                key={skill.id}
                type="button"
                onClick={() => setActiveSkillId(skill.id)}
                aria-pressed={isActive}
                className={`group flex flex-col items-start justify-between rounded-2xl border p-6 text-left transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C92A63] ${
                  isActive
                    ? 'border-[#C92A63] bg-white shadow-sm'
                    : 'border-[#F3D2DD] bg-white/75 hover:border-[#E8A7BE] hover:bg-white'
                }`}
              >
                <div className="w-full">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-medium tabular-nums text-[#A62252]">
                      {skill.number}.
                    </span>
                    <Icon
                      className={`h-5 w-5 transition-colors ${
                        isActive ? 'text-[#C92A63]' : 'text-[#8C6D77]'
                      }`}
                      aria-hidden="true"
                    />
                  </div>

                  <h3 className="mt-4 text-lg font-bold tracking-tight text-[#23191D]">
                    {skill.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-[#7D5B67]">
                    {skill.subtitle}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#574249]">
                    {skill.summary}
                  </p>
                </div>

                <span
                  className={`mt-5 text-xs font-semibold transition-colors ${
                    isActive
                      ? 'text-[#C92A63]'
                      : 'text-[#6B545C] group-hover:text-[#23191D]'
                  }`}
                >
                  {isActive ? 'Sedang ditampilkan' : 'Lihat detail metode →'}
                </span>
              </button>
            );
          })}
        </div>

        {/* Interactive Detail Panel */}
        <div className="mt-6 rounded-2xl border border-[#F3D2DD] bg-white p-6 sm:p-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-medium text-[#8C6D77]">
                Metode Kerja · {activeSkill.title}
              </p>
              <h3 className="mt-1.5 text-xl font-bold tracking-tight text-[#23191D]">
                {activeSkill.keyFocus}
              </h3>

              <ul className="mt-5 divide-y divide-[#F7E0E7] border-t border-b border-[#F7E0E7]">
                {activeSkill.methods.map((method, index) => (
                  <li
                    key={method}
                    className="flex items-start gap-3 py-3 text-sm leading-relaxed text-[#3E2E34]"
                  >
                    <span className="font-mono text-xs font-medium tabular-nums text-[#C92A63] pt-0.5">
                      0{index + 1}
                    </span>
                    <span>{method}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col justify-between rounded-xl bg-[#FFF8FA] p-5 sm:p-6 lg:col-span-5">
              <div>
                <p className="text-xs font-semibold text-[#A62252]">
                  Keluaran & Dokumen Kerja
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#574249]">
                  Setiap tahapan pada keahlian ini dirangkum menjadi keluaran tertulis
                  agar mudah ditinjau ulang bersama tim atau klien.
                </p>

                <ul className="mt-4 space-y-2.5">
                  {activeSkill.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-center justify-between border-b border-[#F3D2DD] pb-2 text-sm font-medium text-[#23191D] last:border-b-0 last:pb-0"
                    >
                      <span>{item}</span>
                      <span className="text-xs text-[#A62252]" aria-hidden="true">
                        ✓
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-4 border-t border-[#F3D2DD]">
                <a
                  href="#karya"
                  className="inline-flex min-h-[40px] items-center text-xs font-semibold text-[#C92A63] hover:text-[#AE2154]"
                >
                  Lihat penerapannya pada bagian Karya ↓
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
