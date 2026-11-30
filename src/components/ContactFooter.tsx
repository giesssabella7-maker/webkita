import { Check, Copy, Mail, Send } from 'lucide-react';
import { useState, type FormEvent } from 'react';

const EMAIL_ADDRESS = 'virgie.issabel@unj.ac.id';

export function ContactFooter() {
  const [copied, setCopied] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL_ADDRESS);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!senderName.trim() || !senderEmail.trim() || !message.trim()) {
      setFormError('Mohon lengkapi nama, alamat email, dan pesan Anda terlebih dahulu.');
      return;
    }
    setFormError('');
    setSubmitted(true);
    setSenderName('');
    setSenderEmail('');
    setMessage('');
  };

  return (
    <>
      <section id="kontak" className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 rounded-2xl border border-[#F3D2DD] bg-[#FFF8FA] p-6 sm:p-10 lg:grid-cols-12 lg:gap-12">
            {/* Left: Contact Invitation */}
            <div className="flex flex-col justify-between lg:col-span-5">
              <div>
                <p className="text-xs font-semibold tracking-wide text-[#C92A63]">
                  Kontak & Kolaborasi
                </p>
                <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#23191D] sm:text-3xl">
                  Terbuka untuk diskusi, magang, dan kolaborasi komunikasi digital.
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-[#574249]">
                  Jika Anda membutuhkan rekan kolaborasi untuk riset audiens,
                  perencanaan kalender konten, atau evaluasi performa kampanye digital,
                  mari berdiskusi melalui formulir atau email langsung.
                </p>
              </div>

              <div className="mt-8 space-y-4 border-t border-[#F3D2DD] pt-6">
                <div>
                  <p className="text-xs font-medium text-[#7D5B67]">Program Studi</p>
                  <p className="mt-1 text-sm font-semibold text-[#23191D]">
                    S1 Hubungan Masyarakat & Komunikasi Digital · UNJ
                  </p>
                </div>

                <div>
                  <p className="text-xs font-medium text-[#7D5B67]">Email Korespondensi</p>
                  <div className="mt-1.5 flex flex-wrap items-center gap-2">
                    <a
                      href={`mailto:${EMAIL_ADDRESS}`}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#23191D] underline decoration-[#E5A3BA] underline-offset-4 hover:text-[#C92A63]"
                    >
                      <Mail className="h-4 w-4 text-[#C92A63]" aria-hidden="true" />
                      <span>{EMAIL_ADDRESS}</span>
                    </a>

                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[#ECC4D2] bg-white px-3 py-1 text-xs font-medium text-[#23191D] transition-colors hover:bg-[#FDE8EE] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C92A63]"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#C92A63]" aria-hidden="true" />
                          <span>Tersalin</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5 text-[#6B545C]" aria-hidden="true" />
                          <span>Salin Email</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Simple Message Form */}
            <div className="rounded-xl border border-[#F3D2DD] bg-white p-5 sm:p-6 lg:col-span-7">
              {submitted ? (
                <div className="flex h-full min-h-[260px] flex-col items-start justify-center">
                  <p className="text-xs font-semibold text-[#C92A63]">
                    Pesan Tersimpan
                  </p>
                  <h3 className="mt-2 text-xl font-bold text-[#23191D]">
                    Terima kasih telah menghubungi Virgie Issabel.
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#574249]">
                    Catatan pesan Anda telah dicatat pada sesi halaman ini. Untuk
                    tindak lanjut cepat, Anda juga dapat mengirim langsung ke{' '}
                    <span className="font-medium text-[#23191D]">{EMAIL_ADDRESS}</span>.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-6 min-h-[42px] rounded-lg border border-[#ECC4D2] bg-[#FFF8FA] px-4 py-2 text-xs font-semibold text-[#23191D] transition-colors hover:bg-[#FDE8EE]"
                  >
                    Tulis Pesan Lainnya
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <label className="flex flex-col gap-1.5">
                      <span className="text-xs font-semibold text-[#23191D]">
                        Nama Lengkap
                      </span>
                      <input
                        type="text"
                        value={senderName}
                        onChange={(e) => setSenderName(e.target.value)}
                        placeholder="Contoh: Nadya Putri"
                        className="min-h-[44px] rounded-lg border border-[#ECC4D2] bg-white px-3.5 py-2 text-sm text-[#23191D] placeholder:text-[#A38A93] focus:border-[#C92A63] focus:outline-none"
                      />
                    </label>

                    <label className="flex flex-col gap-1.5">
                      <span className="text-xs font-semibold text-[#23191D]">
                        Alamat Email
                      </span>
                      <input
                        type="email"
                        value={senderEmail}
                        onChange={(e) => setSenderEmail(e.target.value)}
                        placeholder="nama@domain.com"
                        className="min-h-[44px] rounded-lg border border-[#ECC4D2] bg-white px-3.5 py-2 text-sm text-[#23191D] placeholder:text-[#A38A93] focus:border-[#C92A63] focus:outline-none"
                      />
                    </label>
                  </div>

                  <label className="flex flex-col gap-1.5">
                    <span className="text-xs font-semibold text-[#23191D]">
                      Topik atau Pesan
                    </span>
                    <textarea
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Ceritakan kebutuhan kolaborasi atau pertanyaan Anda..."
                      className="rounded-lg border border-[#ECC4D2] bg-white px-3.5 py-2.5 text-sm text-[#23191D] placeholder:text-[#A38A93] focus:border-[#C92A63] focus:outline-none"
                    />
                  </label>

                  {formError && (
                    <p role="alert" className="text-xs font-medium text-[#B91C1C]">
                      {formError}
                    </p>
                  )}

                  <div className="pt-1">
                    <button
                      type="submit"
                      className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#C92A63] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#AE2154] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C92A63] sm:w-auto"
                    >
                      <Send className="h-4 w-4" aria-hidden="true" />
                      <span>Kirim Pesan</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#F5D6E0] bg-[#FFF8FA] py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 text-xs text-[#6B545C] sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <p>
            © 2026 Virgie Issabel · Mahasiswa Humas dan Komunikasi Digital UNJ
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <a href="#beranda" className="hover:text-[#23191D]">
              Beranda
            </a>
            <a href="#tentang" className="hover:text-[#23191D]">
              Tentang
            </a>
            <a href="#keahlian" className="hover:text-[#23191D]">
              Keahlian
            </a>
            <a href="#karya" className="hover:text-[#23191D]">
              Karya
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
