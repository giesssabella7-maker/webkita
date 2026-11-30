export interface SkillItem {
  id: 'audiens' | 'penjadwalan' | 'monitoring';
  number: string;
  title: string;
  subtitle: string;
  summary: string;
  methods: string[];
  deliverables: string[];
  keyFocus: string;
}

export interface FlowchartStep {
  id: string;
  stepNumber: string;
  title: string;
  shortLabel: string;
  nodeType: 'input' | 'process' | 'decision' | 'test' | 'output';
  description: string;
  criteria: string[];
  branchNote?: string;
}

export interface AudienceScenario {
  id: 'mahasiswa' | 'profesional' | 'komunitas';
  label: string;
  peakHours: string;
  bestDays: string;
  preferredFormat: string;
  reasoning: string;
  hourlyActivity: { time: string; level: number }[];
}

export interface SchedulingStep {
  number: string;
  title: string;
  summary: string;
  breakdown: string[];
}

export interface WeeklyScheduleSlot {
  day: string;
  shortDay: string;
  pillar: 'Edukasi' | 'Relatable' | 'Kampanye' | 'Interaktif';
  format: string;
  timeWindow: string;
  topicExample: string;
  analyticalNote: string;
}

export interface MonitoringStage {
  id: string;
  number: string;
  timeframe: string;
  title: string;
  objective: string;
  actions: string[];
  metrics: { label: string; benchmark: string; note: string }[];
  decisionRule: string;
}

export const SKILLS_DATA: SkillItem[] = [
  {
    id: 'audiens',
    number: '01',
    title: 'Analisis Audiens',
    subtitle: 'Pemetaan Perilaku & Segmentasi',
    summary:
      'Mengubah data demografis, psikografis, serta pola konsumsi informasi menjadi profil audiens yang akurat agar setiap pesan komunikasi terasa relevan dan tepat sasaran.',
    methods: [
      'Audit demografi & rentang usia pengikut pada insight platform',
      'Identifikasi pain points, motivasi, dan gaya bahasa audiens sasaran',
      'Pemetaan jam aktif harian berdasarkan rutinitas audiens',
      'Penyusunan persona audiens untuk menyelaraskan tone of voice',
    ],
    deliverables: [
      'Dokumen Persona Audiens',
      'Peta Jam Aktif Harian',
      'Analisis Ketertarikan Topik',
    ],
    keyFocus: 'Empati berbasis data sebelum menyusun pesan',
  },
  {
    id: 'penjadwalan',
    number: '02',
    title: 'Perencanaan & Penjadwalan Konten',
    subtitle: 'Arsitektur Editorial & Ritme Publikasi',
    summary:
      'Menyusun kalender konten terstruktur yang menyeimbangkan pilar edukasi, kedekatan emosional, serta momentum publik tanpa mengorbankan konsistensi visual maupun pesan.',
    methods: [
      'Pembagian proporsi pilar konten agar pesan tidak monoton',
      'Penyelarasan format visual (Carousel, Reels, Infografis, Story) dengan tujuan pesan',
      'Penentuan jendela waktu unggah prima (golden hour) per segmen',
      'Alur produksi dan kurasi materi minimal H-3 sebelum jadwal tayang',
    ],
    deliverables: [
      'Kalender Editorial Bulanan',
      'Content Pillar Matrix',
      'Alur Penentuan Jam Unggah',
    ],
    keyFocus: 'Konten tepat, format selaras, waktu publikasi terukur',
  },
  {
    id: 'monitoring',
    number: '03',
    title: 'Monitoring & Evaluasi Performa Konten',
    subtitle: 'Pelacakan Engagement & Iterasi Strategi',
    summary:
      'Memantau respons audiens sejak jam pertama unggahan hingga rekapitulasi periodik untuk menilai efektivitas komunikasi sekaligus merumuskan perbaikan strategi berikutnya.',
    methods: [
      'Observasi velocity interaksi pada 1–24 jam awal pascapublikasi',
      'Perhitungan Engagement Rate, Save Rate, Share Rate, dan Reach',
      'Analisis sentimen kolom komentar dan pesan langsung audiens',
      'Rekomendasi Keep, Improve, atau Drop untuk siklus konten berikutnya',
    ],
    deliverables: [
      'Laporan Evaluasi Mingguan & Bulanan',
      'Rekap Sentimen Audiens',
      'Rekomendasi Optimasi Konten',
    ],
    keyFocus: 'Setiap unggahan menjadi pijakan belajar bagi unggahan selanjutnya',
  },
];

export const FLOWCHART_STEPS: FlowchartStep[] = [
  {
    id: 'audit',
    stepNumber: '01',
    title: 'Audit Data Historis 30–90 Hari',
    shortLabel: 'Audit Data',
    nodeType: 'input',
    description:
      'Mengumpulkan data performa unggahan sebelumnya dan grafik jam aktif pengikut untuk melihat pola dasar kapan audiens paling sering membuka platform.',
    criteria: [
      'Ambil rata-rata jangkauan per jam selama 4–12 minggu terakhir',
      'Catat 5 unggahan dengan interaksi tertinggi dan jam tayangnya',
      'Pisahkan data hari kerja (Senin–Jumat) dan akhir pekan (Sabtu–Minggu)',
    ],
    branchNote: 'Lanjut ke pemetaan rutinitas harian audiens.',
  },
  {
    id: 'pola-aktivitas',
    stepNumber: '02',
    title: 'Pemetaan Zona Aktivitas Audiens',
    shortLabel: 'Zona Aktivitas',
    nodeType: 'process',
    description:
      'Mencocokkan data insight dengan perilaku nyata audiens—misalnya jeda antar kelas kuliah, jam makan siang, perjalanan pulang, hingga waktu santai malam hari.',
    criteria: [
      'Slot Pagi (07.30–09.00): pembacaan cepat sebelum aktivitas dimulai',
      'Slot Siang (12.00–13.30): jeda istirahat makan siang & transisi kegiatan',
      'Slot Sore/Malam (18.30–21.00): konsumsi konten mendalam & diskusi',
    ],
    branchNote: 'Masuk ke titik keputusan jenis format dan tujuan pesan.',
  },
  {
    id: 'keputusan-format',
    stepNumber: '03',
    title: 'Klasifikasi Tujuan & Format Konten',
    shortLabel: 'Cek Format',
    nodeType: 'decision',
    description:
      'Titik percabangan penting: waktu unggah tidak boleh disamaratakan karena daya fokus audiens berbeda untuk konten singkat dibandingkan konten edukatif.',
    criteria: [
      'Konten Edukasi / Carousel: butuh waktu baca tenang -> arahkan ke 19.00–20.30',
      'Video Singkat / Reels: cocok untuk jeda santai -> arahkan ke 12.00–13.00 atau 17.30–19.00',
      'Informasi Cepat / Story Interaktif: efektif di pagi & siang -> 08.30 & 12.30',
    ],
    branchNote: 'Pilih kandidat 2 slot waktu untuk diuji konsistensinya.',
  },
  {
    id: 'uji-ab',
    stepNumber: '04',
    title: 'Uji A/B Dua Jendela Waktu',
    shortLabel: 'Uji A/B Slot',
    nodeType: 'test',
    description:
      'Menguji dua slot waktu kandidat pada topik dengan bobot serupa selama dua minggu berturut-turut guna melihat slot mana yang memicu interaksi awal lebih cepat.',
    criteria: [
      'Bandingkan kecepatan likes, komentar, dan saves pada 60 menit pertama',
      'Pastikan kualitas visual dan hook pembuka setara agar hasil uji adil',
      'Hindari mengunggah saat terdapat jadwal acara besar yang memecah perhatian',
    ],
    branchNote: 'Slot dengan performa stabil ditetapkan sebagai jadwal utama.',
  },
  {
    id: 'golden-hour',
    stepNumber: '05',
    title: 'Penetapan Golden Hour & Kalibrasi',
    shortLabel: 'Golden Hour',
    nodeType: 'output',
    description:
      'Mengunci jam unggah terbaik ke dalam kalender editorial bulanan sambil tetap melakukan peninjauan ulang setiap akhir bulan jika terjadi perubahan kebiasaan audiens.',
    criteria: [
      'Kunci jadwal tayang utama pada kalender mingguan tim',
      'Siapkan pengingat interaksi 15 menit sebelum dan 30 menit sesudah unggah',
      'Evaluasi ulang tiap akhir bulan untuk menyesuaikan perubahan musim atau kalender akademik',
    ],
  },
];

export const AUDIENCE_SCENARIOS: AudienceScenario[] = [
  {
    id: 'mahasiswa',
    label: 'Mahasiswa & Gen Z',
    peakHours: '12.15 & 19.30 WIB',
    bestDays: 'Selasa, Kamis, Minggu',
    preferredFormat: 'Carousel ringkas & Reels < 45 detik',
    reasoning:
      'Aktivitas puncak terjadi saat jeda kuliah siang dan waktu santai malam hari. Konten edukatif berbasis slide lebih banyak disimpan (saved) pada malam hari.',
    hourlyActivity: [
      { time: '08:00', level: 38 },
      { time: '10:00', level: 45 },
      { time: '12:00', level: 78 },
      { time: '15:00', level: 54 },
      { time: '18:00', level: 74 },
      { time: '19:30', level: 95 },
      { time: '21:30', level: 82 },
    ],
  },
  {
    id: 'profesional',
    label: 'Profesional Muda',
    peakHours: '08.00 & 18.30 WIB',
    bestDays: 'Senin, Rabu, Kamis',
    preferredFormat: 'Infografis strategis & Ringkasan data',
    reasoning:
      'Pola konsumsi informasi terpusat sebelum jam kerja dimulai dan setelah pulang kerja. Konten bernilai praktis memiliki tingkat share tertinggi di awal pekan.',
    hourlyActivity: [
      { time: '08:00', level: 84 },
      { time: '10:00', level: 42 },
      { time: '12:00', level: 72 },
      { time: '15:00', level: 48 },
      { time: '18:00', level: 88 },
      { time: '19:30', level: 91 },
      { time: '21:30', level: 60 },
    ],
  },
  {
    id: 'komunitas',
    label: 'Komunitas Kampus',
    peakHours: '11.30 & 16.30 WIB',
    bestDays: 'Senin, Rabu, Jumat',
    preferredFormat: 'Poster pengumuman & Story polling',
    reasoning:
      'Informasi kegiatan, publikasi acara, dan ajakan partisipasi lebih efektif diunggah mendekati jam pergantian aktivitas kampus agar langsung dibagikan ulang.',
    hourlyActivity: [
      { time: '08:00', level: 52 },
      { time: '10:00', level: 68 },
      { time: '12:00', level: 89 },
      { time: '15:00', level: 71 },
      { time: '18:00', level: 86 },
      { time: '19:30', level: 79 },
      { time: '21:30', level: 55 },
    ],
  },
];

export const SCHEDULING_PROCESS: SchedulingStep[] = [
  {
    number: '01',
    title: 'Penentuan Rasio Pilar Konten',
    summary:
      'Menjaga keseimbangan nilai informasi agar audiens tidak merasa terus-menerus menerima promosi satu arah.',
    breakdown: [
      '40% Pilar Edukasi & Insight untuk membangun kredibilitas',
      '30% Pilar Relatable & Komunitas untuk memperkuat kedekatan',
      '20% Pilar Informasi & Kampanye untuk tujuan komunikasi utama',
      '10% Pilar Interaktif untuk menjaga dialog dua arah',
    ],
  },
  {
    number: '02',
    title: 'Distribusi Format Lintas Hari',
    summary:
      'Mengatur variasi format di sepanjang minggu supaya algoritma dan ritme konsumsi audiens tetap segar.',
    breakdown: [
      'Selang-seling antara konten mendalam (Carousel) dan konten ringan (Reels/Story)',
      'Menghindari dua unggahan berformat identik secara berturut-turut',
      'Menyesuaikan panjang takarir (caption) dengan konteks waktu pembacaan',
    ],
  },
  {
    number: '03',
    title: 'Penyelarasan Momentum & Buffer Produksi',
    summary:
      'Mengaitkan topik editorial dengan momentum kalender publik serta menerapkan sistem penyangga produksi H-3.',
    breakdown: [
      'Memetakan hari besar nasional, agenda akademik, dan tren relevan sejak awal bulan',
      'Naskah, desain, dan persetujuan selesai minimal 3 hari sebelum tanggal unggah',
      'Menyediakan slot fleksibel untuk merespons isu aktual secara cepat dan terukur',
    ],
  },
];

export const WEEKLY_SCHEDULE_MATRIX: WeeklyScheduleSlot[] = [
  {
    day: 'Senin',
    shortDay: 'Sen',
    pillar: 'Edukasi',
    format: 'Carousel 6 Slide',
    timeWindow: '19.00 WIB',
    topicExample: 'Panduan singkat membaca insight audiens untuk pemula',
    analyticalNote:
      'Awal minggu efektif untuk konten bernilai praktis yang sering disimpan (save) sebagai referensi kerja atau kuliah.',
  },
  {
    day: 'Selasa',
    shortDay: 'Sel',
    pillar: 'Interaktif',
    format: 'Story Polling & Q&A',
    timeWindow: '12.15 WIB',
    topicExample: 'Jajak pendapat kebiasaan konsumsi konten harian pengikut',
    analyticalNote:
      'Jeda makan siang memicu partisipasi ketukan cepat pada fitur stiker polling sekaligus mengumpulkan riset suara audiens.',
  },
  {
    day: 'Rabu',
    shortDay: 'Rab',
    pillar: 'Kampanye',
    format: 'Reels 35 Detik',
    timeWindow: '18.30 WIB',
    topicExample: 'Cerita di balik penyusunan strategi pesan kampanye publik',
    analyticalNote:
      'Pertengahan minggu ideal untuk format video pendek yang mudah dibagikan ulang menjelang waktu istirahat sore.',
  },
  {
    day: 'Kamis',
    shortDay: 'Kam',
    pillar: 'Edukasi',
    format: 'Infografis Tunggal',
    timeWindow: '19.30 WIB',
    topicExample: 'Perbedaan metrik Reach, Impressions, dan Engagement Rate',
    analyticalNote:
      'Visual ringkas satu layar membantu audiens memahami istilah komunikasi digital dengan cepat tanpa kelelahan membaca.',
  },
  {
    day: 'Jumat',
    shortDay: 'Jum',
    pillar: 'Relatable',
    format: 'Reels / Foto Editorial',
    timeWindow: '17.00 WIB',
    topicExample: 'Catatan ringan keseharian mahasiswa Humas & Komunikasi Digital',
    analyticalNote:
      'Menjelang akhir pekan, nada komunikasi dibuat lebih hangat dan humanis untuk menjaga kedekatan emosional.',
  },
  {
    day: 'Sabtu',
    shortDay: 'Sab',
    pillar: 'Relatable',
    format: 'Carousel Ringkas',
    timeWindow: '11.00 WIB',
    topicExample: 'Rangkuman diskusi dan sorotan komentar terbaik pekan ini',
    analyticalNote:
      'Mengapresiasi partisipasi pengikut di akhir pekan mendorong audiens lain ikut aktif berkomentar di unggahan berikutnya.',
  },
  {
    day: 'Minggu',
    shortDay: 'Min',
    pillar: 'Edukasi',
    format: 'Micro-Essay & Story',
    timeWindow: '19.30 WIB',
    topicExample: 'Refleksi komunikasi & persiapan fokus konten pekan depan',
    analyticalNote:
      'Minggu malam memiliki tingkat retensi baca tinggi saat audiens bersiap merencanakan minggu baru.',
  },
];

export const MONITORING_STAGES: MonitoringStage[] = [
  {
    id: 'tahap-1',
    number: '01',
    timeframe: '1–24 Jam Awal',
    title: 'Pemantauan Kecepatan Respons Awal',
    objective:
      'Mengamati sinyal penerimaan audiens sesaat setelah konten tayang sekaligus menjaga percakapan dua arah tetap hidup.',
    actions: [
      'Memeriksa lonjakan likes, komentar, dan shares pada 60 menit pertama',
      'Membalas komentar audiens secara personal dalam 2 jam pertama',
      'Membagikan ulang unggahan ke Story dengan konteks ajakan diskusi tambahan',
    ],
    metrics: [
      {
        label: 'First-Hour Velocity',
        benchmark: '>= 25% total interaksi hari pertama',
        note: 'Menilai kekuatan hook pembuka dan ketepatan jam tayang.',
      },
      {
        label: 'Waktu Balas Komentar',
        benchmark: '< 120 menit',
        note: 'Mendorong sinyal percakapan yang sehat pada algoritma.',
      },
    ],
    decisionRule:
      'Jika respons jam pertama melambat, evaluasi ulang kalimat pembuka (hook) atau lakukan repost Story dengan sudut pandang berbeda.',
  },
  {
    id: 'tahap-2',
    number: '02',
    timeframe: 'Hari ke-3 s.d. ke-7',
    title: 'Rekapitulasi Metrik Kuantitatif Mingguan',
    objective:
      'Mengukur seberapa jauh konten menjangkau audiens baru dan seberapa bermakna interaksi yang tercipta secara objektif.',
    actions: [
      'Mencatat Reach, Impressions, Likes, Comments, Shares, dan Saves pada lembar kerja',
      'Menghitung Engagement Rate (ER) berbasis Reach agar perbandingan antar konten adil',
      'Membandingkan rasio Saves & Shares terhadap total jangkauan per pilar konten',
    ],
    metrics: [
      {
        label: 'Engagement Rate (by Reach)',
        benchmark: 'Rumus: (Total Interaksi / Reach) x 100%',
        note: 'Mengukur daya tarik konten di hadapan audiens yang benar-benar melihatnya.',
      },
      {
        label: 'Save & Share Ratio',
        benchmark: 'Indikator Nilai & Relevansi',
        note: 'Saves menandakan konten bermanfaat; Shares menandakan konten layak disebarluaskan.',
      },
    ],
    decisionRule:
      'Pisahkan metrik jangkauan (awareness) dari metrik simpan/bagikan (depth) agar penilaian tidak bias pada likes semata.',
  },
  {
    id: 'tahap-3',
    number: '03',
    timeframe: 'Mingguan & Bulanan',
    title: 'Analisis Sentimen & Pola Topik',
    objective:
      'Memahami kualitas percakapan di balik angka—apakah pesan dipahami sesuai intensi kehumasan dan memicu sentimen positif.',
    actions: [
      'Mengklasifikasikan komentar ke dalam kategori positif, pertanyaan, masukan, atau netral',
      'Mengidentifikasi kata kunci pertanyaan yang berulang sebagai ide konten lanjutan',
      'Memetakan 3 unggahan performa terbaik dan 3 unggahan performa terendah',
    ],
    metrics: [
      {
        label: 'Distribusi Sentimen',
        benchmark: 'Positif / Pertanyaan / Masukan',
        note: 'Memastikan pesan tidak menimbulkan salah tafsir di ruang publik digital.',
      },
      {
        label: 'Topik Pemicu Diskusi',
        benchmark: 'Komentar substantif > 3 kata',
        note: 'Menunjukkan keterlibatan berpikir audiens terhadap isu yang diangkat.',
      },
    ],
    decisionRule:
      'Setiap pertanyaan berulang di kolom komentar langsung dicatat menjadi bahan utama pilar Edukasi pekan berikutnya.',
  },
  {
    id: 'tahap-4',
    number: '04',
    timeframe: 'Akhir Siklus Bulanan',
    title: 'Evaluasi & Iterasi Strategi (Keep · Improve · Drop)',
    objective:
      'Menutup siklus evaluasi dengan keputusan editorial yang jelas sehingga kalender konten bulan depan bekerja lebih cerdas.',
    actions: [
      'KEEP: Mempertahankan format, gaya visual, dan slot waktu yang terbukti konsisten tinggi',
      'IMPROVE: Memperbaiki elemen tertentu (misalnya hook slide pertama atau durasi video) pada topik potensial',
      'DROP: Menghentikan sementara format atau topik yang berulang kali gagal menjangkau audiens sasaran',
    ],
    metrics: [
      {
        label: 'Keputusan Editorial',
        benchmark: 'Keep · Improve · Drop',
        note: 'Menghasilkan peta jalan praktis untuk kalender konten periode selanjutnya.',
      },
      {
        label: 'Kalibrasi Jam Prima',
        benchmark: 'Pembaruan slot bulanan',
        note: 'Menyesuaikan ulang jadwal unggah jika grafik jam aktif pengikut bergeser.',
      },
    ],
    decisionRule:
      'Hasil evaluasi bulanan langsung diumpankan kembali ke Langkah 01 Flowchart Penentuan Waktu Unggah.',
  },
];
