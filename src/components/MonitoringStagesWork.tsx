import { Calculator, Check } from 'lucide-react';
import { useState } from 'react';
import { MONITORING_STAGES } from '../data/portfolioData';

export function MonitoringStagesWork() {
  const [activeStageId, setActiveStageId] = useState<string>(MONITORING_STAGES[0].id);

  // Interactive ER Calculator state
  const [reachInput, setReachInput] = useState<number>(2400);
  const [likesInput, setLikesInput] = useState<number>(145);
  const [commentsInput, setCommentsInput] = useState<number>(22);
  const [savesInput, setSavesInput] = useState<number>(48);
  const [sharesInput, setSharesInput] = useState<number>(19);

  const activeStage =
    MONITORING_STAGES.find((stage) => stage.id === activeStageId) ??
    MONITORING_STAGES[0];

  const totalInteractions = likesInput + commentsInput + savesInput + sharesInput;
  const safeReach = Math.max(reachInput, 1);
  const engagementRate = ((totalInteractions / safeReach) * 100).toFixed(2);
  const saveShareRatio = (((savesInput + sharesInput) / safeReach) * 100).toFixed(2);

  const erNumeric = parseFloat(engagementRate);
  const evaluationVerdict =
    erNumeric >= 6
      ? 'Keep — Performa sangat kuat; jadikan rujukan format & jam tayang.'
      : erNumeric >= 3
        ? 'Improve — Performa baik; uji variasi hook pembuka untuk menaikkan saves.'
        : 'Drop / Evaluasi Ulang — Tinjau ulang relevansi topik atau waktu unggah.';

  return (
    <article
      aria-labelledby="karya-monitoring-title"
      className="rounded-2xl border border-[#F3D2DD] bg-white p-5 sm:p-8"
    >
      <div className="flex flex-col gap-3 border-b border-[#F5D6E0] pb-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs font-medium text-[#A62252]">
            Karya 03 · Monitoring & Evaluasi
          </p>
          <h3
            id="karya-monitoring-title"
            className="mt-1.5 text-xl font-bold tracking-tight text-[#23191D] sm:text-2xl"
          >
            Tahapan Monitoring Engagement dan Evaluasi Konten
          </h3>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#574249]">
            Empat tahapan berurutan setelah konten tayang untuk memantau interaksi,
            membaca sentimen publik, serta merumuskan keputusan perbaikan yang terukur.
          </p>
        </div>

        <p className="text-xs font-medium text-[#7D5B67] whitespace-nowrap shrink-0">
          4 Tahapan · Siklus Evaluasi
        </p>
      </div>

      {/* 4 Interactive Stage Tabs */}
      <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {MONITORING_STAGES.map((stage) => {
          const isActive = stage.id === activeStageId;

          return (
            <button
              key={stage.id}
              type="button"
              onClick={() => setActiveStageId(stage.id)}
              aria-pressed={isActive}
              className={`flex min-h-[84px] flex-col justify-between rounded-xl border p-4 text-left transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C92A63] ${
                isActive
                  ? 'border-[#C92A63] bg-[#FDE8EE]/80 shadow-sm'
                  : 'border-[#F3D2DD] bg-[#FFF9FB] hover:border-[#E5A3BA] hover:bg-white'
              }`}
            >
              <div className="flex w-full items-center justify-between gap-2">
                <span className="font-mono text-xs font-semibold tabular-nums text-[#C92A63]">
                  Tahap {stage.number}
                </span>
                <span className="text-[11px] font-medium text-[#7D5B67]">
                  {stage.timeframe}
                </span>
              </div>
              <p className="mt-2 text-sm font-bold leading-snug text-[#23191D]">
                {stage.title}
              </p>
            </button>
          );
        })}
      </div>

      {/* Stage Detail Panel */}
      <div className="mt-5 rounded-xl border border-[#F3D2DD] bg-[#FFF9FB] p-5 sm:p-6">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-xs font-medium text-[#A62252]">
              Tahap {activeStage.number} · {activeStage.timeframe}
            </p>
            <h4 className="mt-1 text-lg font-bold text-[#23191D]">
              {activeStage.title}
            </h4>
            <p className="mt-2 text-sm leading-relaxed text-[#574249]">
              {activeStage.objective}
            </p>

            <ul className="mt-5 space-y-2.5 border-t border-[#F3D2DD] pt-4">
              {activeStage.actions.map((action) => (
                <li
                  key={action}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-[#23191D]"
                >
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#C92A63]"
                    aria-hidden="true"
                  />
                  <span>{action}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col justify-between gap-4 lg:col-span-5">
            <div className="space-y-3">
              {activeStage.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-xl border border-[#F3D2DD] bg-white p-4"
                >
                  <p className="text-xs font-medium text-[#7D5B67]">{metric.label}</p>
                  <p className="mt-1 font-mono text-sm font-semibold tabular-nums text-[#23191D]">
                    {metric.benchmark}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#574249]">
                    {metric.note}
                  </p>
                </div>
              ))}
            </div>

            <div className="rounded-xl border border-[#F1C7D5] bg-[#FDE8EE]/60 p-4">
              <p className="text-xs font-semibold text-[#8F1D48]">
                Kaidah Keputusan Evaluasi
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#3E2E34]">
                {activeStage.decisionRule}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Engagement Rate Practice Calculator */}
      <div className="mt-7 border-t border-[#F5D6E0] pt-6">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2">
            <Calculator className="h-4 w-4 text-[#C92A63]" aria-hidden="true" />
            <h4 className="text-sm font-bold text-[#23191D]">
              Simulasi Hitung Engagement Rate (by Reach)
            </h4>
          </div>
          <p className="text-xs text-[#6B545C]">
            Ubah angka di bawah untuk mencoba cara evaluasi performa unggahan.
          </p>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-5 lg:col-span-8">
            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-medium text-[#574249]">Reach</span>
              <input
                type="number"
                min={1}
                value={reachInput}
                onChange={(e) => setReachInput(Math.max(1, Number(e.target.value) || 1))}
                className="min-h-[42px] rounded-lg border border-[#ECC4D2] bg-white px-3 py-2 font-mono text-sm tabular-nums text-[#23191D] focus:border-[#C92A63] focus:outline-none"
              />
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-medium text-[#574249]">Likes</span>
              <input
                type="number"
                min={0}
                value={likesInput}
                onChange={(e) => setLikesInput(Math.max(0, Number(e.target.value) || 0))}
                className="min-h-[42px] rounded-lg border border-[#ECC4D2] bg-white px-3 py-2 font-mono text-sm tabular-nums text-[#23191D] focus:border-[#C92A63] focus:outline-none"
              />
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-medium text-[#574249]">Komentar</span>
              <input
                type="number"
                min={0}
                value={commentsInput}
                onChange={(e) =>
                  setCommentsInput(Math.max(0, Number(e.target.value) || 0))
                }
                className="min-h-[42px] rounded-lg border border-[#ECC4D2] bg-white px-3 py-2 font-mono text-sm tabular-nums text-[#23191D] focus:border-[#C92A63] focus:outline-none"
              />
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-medium text-[#574249]">Saves</span>
              <input
                type="number"
                min={0}
                value={savesInput}
                onChange={(e) => setSavesInput(Math.max(0, Number(e.target.value) || 0))}
                className="min-h-[42px] rounded-lg border border-[#ECC4D2] bg-white px-3 py-2 font-mono text-sm tabular-nums text-[#23191D] focus:border-[#C92A63] focus:outline-none"
              />
            </label>
            <label className="col-span-2 flex flex-col gap-1.5 sm:col-span-1">
              <span className="text-xs font-medium text-[#574249]">Shares</span>
              <input
                type="number"
                min={0}
                value={sharesInput}
                onChange={(e) => setSharesInput(Math.max(0, Number(e.target.value) || 0))}
                className="min-h-[42px] rounded-lg border border-[#ECC4D2] bg-white px-3 py-2 font-mono text-sm tabular-nums text-[#23191D] focus:border-[#C92A63] focus:outline-none"
              />
            </label>
          </div>

          <div className="flex flex-col justify-between rounded-xl border border-[#F3D2DD] bg-[#FFF8FA] p-4 lg:col-span-4">
            <div className="flex items-baseline justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-[#7D5B67]">ER by Reach</p>
                <p className="mt-0.5 font-mono text-2xl font-bold tabular-nums text-[#C92A63]">
                  {engagementRate}%
                </p>
              </div>
              <div className="text-right">
                <p className="text-xs font-medium text-[#7D5B67]">Save & Share</p>
                <p className="mt-0.5 font-mono text-base font-semibold tabular-nums text-[#23191D]">
                  {saveShareRatio}%
                </p>
              </div>
            </div>

            <p className="mt-3 border-t border-[#F3D2DD] pt-2.5 text-xs leading-relaxed text-[#3E2E34]">
              {evaluationVerdict}
            </p>
          </div>
        </div>
      </div>
    </article>
  );
}
