import { useState } from 'react';
import {
  SCHEDULING_PROCESS,
  WEEKLY_SCHEDULE_MATRIX,
  type WeeklyScheduleSlot,
} from '../data/portfolioData';

type PillarFilter = 'Semua' | WeeklyScheduleSlot['pillar'];

const PILLAR_FILTERS: PillarFilter[] = [
  'Semua',
  'Edukasi',
  'Relatable',
  'Kampanye',
  'Interaktif',
];

export function SchedulingAnalysisWork() {
  const [selectedDay, setSelectedDay] = useState<string>('Senin');
  const [pillarFilter, setPillarFilter] = useState<PillarFilter>('Semua');

  const filteredDays =
    pillarFilter === 'Semua'
      ? WEEKLY_SCHEDULE_MATRIX
      : WEEKLY_SCHEDULE_MATRIX.filter((item) => item.pillar === pillarFilter);

  const activeDaySlot =
    filteredDays.find((item) => item.day === selectedDay) ??
    filteredDays[0] ??
    WEEKLY_SCHEDULE_MATRIX[0];

  const handleFilterChange = (pillar: PillarFilter) => {
    setPillarFilter(pillar);
    const matching =
      pillar === 'Semua'
        ? WEEKLY_SCHEDULE_MATRIX
        : WEEKLY_SCHEDULE_MATRIX.filter((item) => item.pillar === pillar);
    if (matching.length > 0 && !matching.some((d) => d.day === selectedDay)) {
      setSelectedDay(matching[0].day);
    }
  };

  return (
    <article
      aria-labelledby="karya-penjadwalan-title"
      className="rounded-2xl border border-[#F3D2DD] bg-white p-5 sm:p-8"
    >
      <div className="flex flex-col gap-3 border-b border-[#F5D6E0] pb-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs font-medium text-[#A62252]">
            Karya 02 · Analisis Penjadwalan
          </p>
          <h3
            id="karya-penjadwalan-title"
            className="mt-1.5 text-xl font-bold tracking-tight text-[#23191D] sm:text-2xl"
          >
            Proses Analisis Penjadwalan Konten
          </h3>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#574249]">
            Penjadwalan konten tidak hanya menentukan tanggal tayang, tetapi juga
            menjaga keseimbangan topik, rotasi format, dan kesiapan produksi sebelum
            unggah.
          </p>
        </div>

        <p className="text-xs font-medium text-[#7D5B67] whitespace-nowrap shrink-0">
          3 Tahap Analisis · Ritme Mingguan
        </p>
      </div>

      {/* 3 Analytical Process Steps */}
      <div className="mt-7 grid grid-cols-1 gap-5 lg:grid-cols-3">
        {SCHEDULING_PROCESS.map((step) => (
          <div
            key={step.number}
            className="flex flex-col justify-between rounded-xl border border-[#F5D6E0] bg-[#FFF9FB] p-5"
          >
            <div>
              <span className="font-mono text-xs font-semibold tabular-nums text-[#C92A63]">
                Langkah {step.number}
              </span>
              <h4 className="mt-2 text-base font-bold text-[#23191D]">{step.title}</h4>
              <p className="mt-2 text-sm leading-relaxed text-[#574249]">
                {step.summary}
              </p>
            </div>

            <ul className="mt-4 space-y-2 border-t border-[#F3D2DD] pt-4">
              {step.breakdown.map((point) => (
                <li
                  key={point}
                  className="text-xs leading-relaxed text-[#3E2E34]"
                >
                  · {point}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Pillar Proportion Visual Strip */}
      <div className="mt-7 rounded-xl border border-[#F5D6E0] bg-white p-5">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs font-semibold text-[#23191D]">
            Komposisi Rasio Pilar Konten Mingguan
          </p>
          <p className="text-xs text-[#6B545C]">
            40% Edukasi · 30% Relatable · 20% Kampanye · 10% Interaktif
          </p>
        </div>

        <div
          aria-label="Proporsi pilar konten 40 persen edukasi, 30 persen relatable, 20 persen kampanye, 10 persen interaktif"
          className="mt-3 flex h-3 w-full overflow-hidden rounded-full bg-[#FDE8EE]"
        >
          <div className="h-full w-[40%] bg-[#C92A63]" title="Edukasi 40%" />
          <div className="h-full w-[30%] bg-[#E06C93]" title="Relatable 30%" />
          <div className="h-full w-[20%] bg-[#EE9EB9]" title="Kampanye 20%" />
          <div className="h-full w-[10%] bg-[#F7CAD9]" title="Interaktif 10%" />
        </div>
      </div>

      {/* Interactive Weekly Schedule Matrix */}
      <div className="mt-7 border-t border-[#F5D6E0] pt-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h4 className="text-base font-bold text-[#23191D]">
              Simulasi Matriks Jadwal Mingguan
            </h4>
            <p className="text-xs text-[#574249]">
              Saring berdasarkan pilar atau pilih hari untuk melihat alasan analitisnya.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter pilar konten"
            className="flex flex-wrap gap-1.5 rounded-xl bg-[#FDE8EE] p-1"
          >
            {PILLAR_FILTERS.map((pillar) => {
              const isActive = pillarFilter === pillar;
              return (
                <button
                  key={pillar}
                  type="button"
                  onClick={() => handleFilterChange(pillar)}
                  aria-pressed={isActive}
                  className={`min-h-[36px] rounded-lg px-3 py-1 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C92A63] ${
                    isActive
                      ? 'bg-white text-[#23191D] shadow-sm'
                      : 'text-[#6B545C] hover:text-[#23191D]'
                  }`}
                >
                  {pillar}
                </button>
              );
            })}
          </div>
        </div>

        {/* Day Selector Grid (Mobile-friendly) */}
        <div className="mt-5 grid grid-cols-4 gap-2 sm:grid-cols-7">
          {WEEKLY_SCHEDULE_MATRIX.map((slot) => {
            const isMatched =
              pillarFilter === 'Semua' || slot.pillar === pillarFilter;
            const isSelected = activeDaySlot.day === slot.day;

            return (
              <button
                key={slot.day}
                type="button"
                disabled={!isMatched}
                onClick={() => setSelectedDay(slot.day)}
                aria-pressed={isSelected}
                className={`flex min-h-[60px] flex-col items-start justify-between rounded-xl border p-3 text-left transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C92A63] ${
                  !isMatched
                    ? 'cursor-not-allowed border-[#F7E5EC] bg-[#FFFBFD] opacity-40'
                    : isSelected
                      ? 'border-[#C92A63] bg-[#FDE8EE]/80 shadow-sm'
                      : 'border-[#F3D2DD] bg-white hover:border-[#E5A3BA]'
                }`}
              >
                <span className="text-xs font-bold text-[#23191D]">
                  <span className="sm:hidden">{slot.shortDay}</span>
                  <span className="hidden sm:inline">{slot.day}</span>
                </span>
                <span className="mt-1 text-[11px] font-medium text-[#A62252]">
                  {slot.pillar}
                </span>
              </button>
            );
          })}
        </div>

        {/* Selected Day Analytical Card */}
        <div className="mt-4 rounded-xl border border-[#F3D2DD] bg-[#FFF9FB] p-5 sm:p-6">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-12">
            <div className="md:col-span-5">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#7D5B67]">
                <span className="font-semibold text-[#C92A63]">
                  {activeDaySlot.day}
                </span>
                <span aria-hidden="true">·</span>
                <span>Pilar {activeDaySlot.pillar}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">
                  {activeDaySlot.timeWindow}
                </span>
              </div>

              <p className="mt-2 text-base font-bold text-[#23191D]">
                {activeDaySlot.format}
              </p>
              <p className="mt-1.5 text-sm text-[#3E2E34]">
                Contoh topik: {activeDaySlot.topicExample}
              </p>
            </div>

            <div className="border-t border-[#F3D2DD] pt-4 md:col-span-7 md:border-t-0 md:border-l md:pl-6 md:pt-0">
              <p className="text-xs font-semibold text-[#A62252]">
                Alasan Analitis Penjadwalan
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#574249]">
                {activeDaySlot.analyticalNote}
              </p>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
