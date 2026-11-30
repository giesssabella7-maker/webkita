import { ArrowDown, ArrowRight, CheckCircle2, Clock, GitBranch } from 'lucide-react';
import { useState } from 'react';
import {
  AUDIENCE_SCENARIOS,
  FLOWCHART_STEPS,
  type AudienceScenario,
} from '../data/portfolioData';

const NODE_TYPE_LABELS: Record<string, string> = {
  input: 'Masukan Data',
  process: 'Pemetaan Pola',
  decision: 'Titik Keputusan',
  test: 'Validasi Uji',
  output: 'Hasil Akhir',
};

export function UploadFlowchartWork() {
  const [selectedStepId, setSelectedStepId] = useState<string>(FLOWCHART_STEPS[0].id);
  const [scenarioId, setScenarioId] = useState<AudienceScenario['id']>('mahasiswa');

  const activeStep =
    FLOWCHART_STEPS.find((s) => s.id === selectedStepId) ?? FLOWCHART_STEPS[0];
  const activeScenario =
    AUDIENCE_SCENARIOS.find((s) => s.id === scenarioId) ?? AUDIENCE_SCENARIOS[0];

  return (
    <article
      aria-labelledby="karya-flowchart-title"
      className="rounded-2xl border border-[#F3D2DD] bg-white p-5 sm:p-8"
    >
      <div className="flex flex-col gap-3 border-b border-[#F5D6E0] pb-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs font-medium text-[#A62252]">
            Karya 01 · Flowchart Strategi
          </p>
          <h3
            id="karya-flowchart-title"
            className="mt-1.5 text-xl font-bold tracking-tight text-[#23191D] sm:text-2xl"
          >
            Flowchart Proses Penentuan Waktu Unggah
          </h3>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#574249]">
            Alur sistematis untuk menentukan jam tayang terbaik tanpa mengandalkan
            tebakan. Ketuk setiap simpul pada diagram untuk meninjau kriteria
            pengambilan keputusannya.
          </p>
        </div>

        <p className="text-xs font-medium text-[#7D5B67] whitespace-nowrap shrink-0">
          5 Tahap · Interaktif
        </p>
      </div>

      {/* Interactive Flowchart Diagram */}
      <div className="mt-7">
        <div className="flex flex-col gap-2 lg:flex-row lg:items-stretch lg:gap-2">
          {FLOWCHART_STEPS.map((step, index) => {
            const isSelected = step.id === selectedStepId;
            const isDecision = step.nodeType === 'decision';

            return (
              <div
                key={step.id}
                className="flex flex-col items-center lg:flex-1 lg:flex-row"
              >
                <button
                  type="button"
                  onClick={() => setSelectedStepId(step.id)}
                  aria-pressed={isSelected}
                  className={`flex min-h-[56px] w-full flex-col justify-between rounded-xl border p-4 text-left transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C92A63] lg:h-full ${
                    isSelected
                      ? 'border-[#C92A63] bg-[#FDE8EE]/70 shadow-sm'
                      : isDecision
                        ? 'border-[#E9A9BF] bg-[#FFF8FA] hover:border-[#C92A63]'
                        : 'border-[#F3D2DD] bg-white hover:border-[#E5A3BA] hover:bg-[#FFF9FB]'
                  }`}
                >
                  <div className="flex w-full items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold tabular-nums text-[#C92A63]">
                      {step.stepNumber}
                    </span>
                    <span className="text-[11px] font-medium text-[#7D5B67]">
                      {NODE_TYPE_LABELS[step.nodeType]}
                    </span>
                  </div>

                  <p className="mt-2.5 text-sm font-semibold leading-snug text-[#23191D]">
                    {step.shortLabel}
                  </p>

                  {isDecision && (
                    <span className="mt-2 inline-flex items-center gap-1 text-[11px] font-medium text-[#A62252]">
                      <GitBranch className="h-3 w-3" aria-hidden="true" />
                      <span>Percabangan format</span>
                    </span>
                  )}
                </button>

                {index < FLOWCHART_STEPS.length - 1 && (
                  <div
                    className="flex shrink-0 items-center justify-center py-1 text-[#C92A63] lg:px-1 lg:py-0"
                    aria-hidden="true"
                  >
                    <ArrowDown className="h-4 w-4 lg:hidden" />
                    <ArrowRight className="hidden h-4 w-4 lg:block" />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Selected Flowchart Node Detail */}
        <div className="mt-6 grid grid-cols-1 gap-6 rounded-xl border border-[#F5D6E0] bg-[#FFF9FB] p-5 sm:p-6 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#8C6D77]">
              <span className="font-mono font-semibold tabular-nums text-[#C92A63]">
                Simpul {activeStep.stepNumber}
              </span>
              <span aria-hidden="true">·</span>
              <span>{NODE_TYPE_LABELS[activeStep.nodeType]}</span>
            </div>

            <h4 className="mt-2 text-lg font-bold text-[#23191D]">
              {activeStep.title}
            </h4>
            <p className="mt-2 text-sm leading-relaxed text-[#574249]">
              {activeStep.description}
            </p>

            {activeStep.branchNote && (
              <p className="mt-4 border-t border-[#F3D2DD] pt-3 text-xs font-medium text-[#8F1D48]">
                Arah alur berikutnya: {activeStep.branchNote}
              </p>
            )}
          </div>

          <div className="lg:col-span-6">
            <p className="text-xs font-semibold text-[#6B545C]">
              Parameter & Kriteria Keputusan
            </p>
            <ul className="mt-3 space-y-2.5">
              {activeStep.criteria.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-[#23191D]"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#C92A63]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Interactive Audience Golden Hour Simulator */}
      <div className="mt-8 border-t border-[#F5D6E0] pt-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-semibold text-[#A62252]">
              Simulasi Output Flowchart
            </p>
            <p className="mt-0.5 text-sm text-[#574249]">
              Pilih segmen audiens untuk melihat perbandingan pola jam aktif dan
              rekomendasi waktu unggah:
            </p>
          </div>

          {/* Segmented Control */}
          <div
            role="group"
            aria-label="Pilih segmen audiens"
            className="flex flex-wrap gap-1.5 rounded-xl bg-[#FDE8EE] p-1"
          >
            {AUDIENCE_SCENARIOS.map((sc) => {
              const isCurrent = sc.id === scenarioId;
              return (
                <button
                  key={sc.id}
                  type="button"
                  onClick={() => setScenarioId(sc.id)}
                  aria-pressed={isCurrent}
                  className={`min-h-[38px] rounded-lg px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C92A63] ${
                    isCurrent
                      ? 'bg-white text-[#23191D] shadow-sm'
                      : 'text-[#6B545C] hover:text-[#23191D]'
                  }`}
                >
                  {sc.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Scenario Result + Hourly Activity Bar Visualization */}
        <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="grid grid-cols-1 gap-4 rounded-xl border border-[#F3D2DD] bg-white p-5 sm:grid-cols-3 lg:col-span-7">
            <div>
              <p className="flex items-center gap-1.5 text-xs font-medium text-[#7D5B67]">
                <Clock className="h-3.5 w-3.5 text-[#C92A63]" aria-hidden="true" />
                <span>Golden Hour</span>
              </p>
              <p className="mt-1.5 font-mono text-base font-semibold tabular-nums text-[#23191D]">
                {activeScenario.peakHours}
              </p>
            </div>
            <div>
              <p className="text-xs font-medium text-[#7D5B67]">Hari Optimal</p>
              <p className="mt-1.5 text-sm font-semibold text-[#23191D]">
                {activeScenario.bestDays}
              </p>
            </div>
            <div>
              <p className="text-xs font-medium text-[#7D5B67]">Format Efektif</p>
              <p className="mt-1.5 text-sm font-semibold text-[#23191D]">
                {activeScenario.preferredFormat}
              </p>
            </div>
            <p className="border-t border-[#F5D6E0] pt-3 text-sm leading-relaxed text-[#574249] sm:col-span-3">
              {activeScenario.reasoning}
            </p>
          </div>

          <div className="rounded-xl border border-[#F3D2DD] bg-[#FFF9FB] p-5 lg:col-span-5">
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold text-[#23191D]">
                Indeks Aktivitas Harian
              </p>
              <p className="text-[11px] text-[#7D5B67]">Skala 0–100</p>
            </div>

            <div className="mt-4 flex h-28 items-end justify-between gap-2">
              {activeScenario.hourlyActivity.map((slot) => {
                const isPeak = slot.level >= 85;
                return (
                  <div
                    key={slot.time}
                    className="flex flex-1 flex-col items-center gap-1.5"
                  >
                    <span className="font-mono text-[10px] tabular-nums text-[#6B545C]">
                      {slot.level}
                    </span>
                    <div className="flex h-16 w-full items-end rounded-md bg-[#F9DCE6]/60">
                      <div
                        style={{ height: `${slot.level}%` }}
                        className={`w-full rounded-md transition-all duration-200 ${
                          isPeak ? 'bg-[#C92A63]' : 'bg-[#EA9BB6]'
                        }`}
                      />
                    </div>
                    <span className="font-mono text-[10px] tabular-nums text-[#574249]">
                      {slot.time}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
