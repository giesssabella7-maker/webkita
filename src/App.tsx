import { useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactFooter } from './components/ContactFooter';
import { HeroSection } from './components/HeroSection';
import { MonitoringStagesWork } from './components/MonitoringStagesWork';
import { Navbar } from './components/Navbar';
import { SchedulingAnalysisWork } from './components/SchedulingAnalysisWork';
import { SkillsSection } from './components/SkillsSection';
import { UploadFlowchartWork } from './components/UploadFlowchartWork';

type WorkTab = 'semua' | 'flowchart' | 'penjadwalan' | 'monitoring';

const WORK_TABS: { id: WorkTab; label: string }[] = [
  { id: 'semua', label: 'Semua Karya' },
  { id: 'flowchart', label: '01. Flowchart Waktu Unggah' },
  { id: 'penjadwalan', label: '02. Analisis Penjadwalan' },
  { id: 'monitoring', label: '03. Monitoring & Evaluasi' },
];

export default function App() {
  const [activeWorkTab, setActiveWorkTab] = useState<WorkTab>('semua');

  return (
    <div className="min-h-screen bg-white text-[#23191D]">
      <Navbar />

      <main>
        <HeroSection />
        <AboutSection />
        <SkillsSection />

        {/* Karya Section */}
        <section
          id="karya"
          className="border-b border-[#F5D6E0] bg-gradient-to-b from-white via-[#FFF9FB] to-[#FFF8FA] py-14 sm:py-20"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold tracking-wide text-[#C92A63]">
                  Karya & Kerangka Kerja
                </p>
                <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#23191D] sm:text-3xl">
                  Bagaimana strategi konten dirancang, dijadwalkan, dan dievaluasi.
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#574249]">
                  Tiga studi kerangka kerja yang merangkum proses penentuan waktu
                  unggah, analisis penjadwalan mingguan, serta tahapan pemantauan
                  engagement.
                </p>
              </div>

              {/* Interactive Section Filter */}
              <div
                role="group"
                aria-label="Filter tampilan karya"
                className="flex flex-wrap gap-1.5 rounded-xl bg-[#FDE8EE] p-1 self-start md:self-end"
              >
                {WORK_TABS.map((tab) => {
                  const isActive = activeWorkTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveWorkTab(tab.id)}
                      aria-pressed={isActive}
                      className={`min-h-[38px] rounded-lg px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C92A63] ${
                        isActive
                          ? 'bg-white text-[#23191D] shadow-sm'
                          : 'text-[#6B545C] hover:text-[#23191D]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-8 space-y-8">
              {(activeWorkTab === 'semua' || activeWorkTab === 'flowchart') && (
                <UploadFlowchartWork />
              )}
              {(activeWorkTab === 'semua' || activeWorkTab === 'penjadwalan') && (
                <SchedulingAnalysisWork />
              )}
              {(activeWorkTab === 'semua' || activeWorkTab === 'monitoring') && (
                <MonitoringStagesWork />
              )}
            </div>
          </div>
        </section>
      </main>

      <ContactFooter />
    </div>
  );
}
