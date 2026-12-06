/*
  ============================================================
  DATA LOMBA — edit this file to update the website content.
  Sumber utama: Petunjuk Pelaksanaan (Juklak–Juknis) LARGALANG 21
  tertanggal 4 Desember 2026, dan poster resmi.
  Jika ada yang belum dikonfirmasi, kosongkan bagian itu (null / [])
  dan situs akan menampilkan "akan diumumkan".
  ============================================================
*/
window.SITE_DATA = {

  event: {
    shortName: "LARGALANG XXI",
    fullName: "Lomba Antar Regu Penggalang (LARGALANG) XXI",
    subtitle: "Lomba Pramuka Antar Regu Penggalang Se-Jawa Barat dan Banten",
    ambalan: "Ambalan Jendral Soedirman & Cut Meutia",
    gugusDepan: "Gugus Depan 01.071 & 01.072",
    organizer: "SMA Pesantren Terpadu Hayatan Thayyibah",
    participants: "Pramuka Penggalang SMP/MTs sederajat se-Jawa Barat dan Banten",
    date: "16 Januari 2027",
    startISO: "2027-01-16T06:30:00+07:00",
    time: "06:30 WIB – selesai",
    location: "Kampus SMA Pesantren Terpadu Hayatan Thayyibah",
    address: "Jl. Karamat No. 123, Kecamatan Gunung Puyuh, Kota Sukabumi, Jawa Barat",
    fee: "Rp220.000",
    feeNote: "per regu",
    registrationStart: "2026-11-17",
    registrationEnd: "2027-01-01",
    registrationPeriodText: "17 November 2026 – 1 Januari 2027",
    // Google Form pendaftaran, diambil dari tautan bio Instagram
    // (tanpa parameter pelacak). Belum diuji langsung dari lingkungan
    // pembuatan situs — buka sekali untuk memastikan berfungsi.
    registrationUrl: "https://forms.gle/kmj1CBS6TnZBtdxp8",
    tema: "“MENEMBUS KEGELAPAN, MENUJU CAHAYA”",
    motto: "“SATU LANGKAH, SATU MIMPI, KEPADA PRAMUKA KAMI MENGABDI”",
    objectives: [
      "Meningkatkan kekompakan dan kerja sama antaranggota regu.",
      "Melatih kreativitas peserta dalam berbagai mata lomba.",
      "Menanamkan semangat kebersamaan dan persaudaraan.",
      "Menciptakan suasana kegiatan Pramuka yang aktif, kreatif, dan menyenangkan."
    ]
  },

  // Persyaratan pendaftaran — dari Juklak, Ketentuan Umum & Persyaratan.
  requirements: {
    general: [
      "Peserta tercatat sebagai siswa SMP/MTs dan sederajat.",
      "Setiap sekolah/gudep mengirim minimal 2 regu, masing-masing 8 orang.",
      "Membayar biaya registrasi Rp220.000 per regu saat pendaftaran.",
      "Mengisi formulir pendaftaran.",
      "Membawa Surat Rekomendasi dari Kepala Sekolah/Ka. Mabigus.",
      "Peserta dianjurkan memakai baju Pramuka; boleh memakai baju lapangan masing-masing."
    ],
    technicalMeeting: {
      text: "Wajib mengikuti technical meeting. Boleh diwakilkan oleh 1 pembimbing dan 2 perwakilan peserta per pangkalan. Pangkalan yang tidak hadir dianggap menyetujui hasil technical meeting.",
      date: null,   // PLACEHOLDER: tanggal belum ditentukan panitia
      time: "09.00 WIB",
      place: "Ruang Multimedia, Kampus SMA Pesantren Terpadu Hayatan Thayyibah"
    },
    specific: [
      "Wajib mengikuti semua aturan lomba hasil technical meeting.",
      "Melakukan pendaftaran ulang sebelum upacara pembukaan (05.20–06.10 WIB).",
      "Mengisi formulir peserta dengan benar.",
      "Membawa perlengkapan sesuai mata lomba: tongkat dan tali tambang (Pioneering), spidol papan tulis hitam (PUPK), tongkat (LKBBT), alat tulis (P3K, SMS)."
    ],
    offline: "Sekolah yang kendala mendaftar online dapat mendaftar secara offline, dengan wajib menghubungi panitia terlebih dahulu untuk menentukan waktu pertemuan."
  },

  // Susunan acara hari pelaksanaan (Juklak bagian E).
  program: [
    { time: "05.20–06.10", activity: "Registrasi ulang", note: "Humas" },
    { time: "06.10–06.30", activity: "Persiapan peserta", note: "" },
    { time: "06.30–07.10", activity: "Upacara pembukaan, simbolis & penampilan Grand Opening", note: "" },
    { time: "07.10–07.40", activity: "Sambutan-sambutan", note: "Kak Mabigus Gugus Depan; Kak Kwarcab Kota Sukabumi; Kak Mabicab Kota Sukabumi" },
    { time: "07.40–08.00", activity: "Pembukaan & pengarahan lomba", note: "Master of Ceremony" },
    { time: "08.00–12.10", activity: "Perlombaan: SMS, P3K, Bongpasten, KIM (eksternal); Pioneering, LKBBT, PUPK (internal)", note: "" },
    { time: "12.10–13.00", activity: "Istirahat, sholat & ishoma", note: "" },
    { time: "13.00–14.30", activity: "Perlombaan Tari Kreasi", note: "" },
    { time: "14.30–16.00", activity: "Perlombaan Yel-Yel", note: "" },
    { time: "16.00–16.30", activity: "Istirahat, sholat & ishoma", note: "" },
    { time: "16.30–17.00", activity: "Upacara penutupan LARGALANG 21", note: "" }
  ],

  contact: {
    instagram: { label: "@largalangofficial", url: "https://instagram.com/largalangofficial" },
    tiktok: { label: "@largalang_21", url: "https://www.tiktok.com/@largalang_21" },
    email: "largalangofficial@gmail.com",
    // Kontak panitia dari Juklak. Nomor Kak Salwa (+62 858-1768-6138) dari poster
    // belum tercantum di Juklak; tambahkan kembali jika panitia mengonfirmasi.
    committee: [
      { role: "Pembina Pramuka", name: "Abdulloh Syafi'ie", phone: "0815-6325-1822" },
      { role: "Ketua Largalang 21", name: "Nugie Ali Putra Adiwarta", phone: "0878-2342-7168" },
      { role: "Sekretaris Largalang 21", name: "Kaizan Farzin Atmaja", phone: "0822-4660-6575" },
      { role: "Humas Largalang 21", name: "Faiz Alkhoiri Ar Rasyid", phone: "0895-4113-92889" },
      { role: "Koordinator Pos Largalang 21", name: "Azfar Faiz Maulana", phone: "0822-4673-5732" }
    ]
  },

  // Juklak-Juknis resmi (PDF). Dipakai sebagai panduan lomba di setiap mata lomba.
  guidelineFile: "assets/docs/juklak-largalang21.pdf",

  // Sepuluh mata lomba. Diisi dari Juklak bagian G (Teknis Perlombaan).
  categories: [
    {
      id: "tari-kreasi", name: "Tari Kreasi", icon: "music",
      summary: "Tarian kreasi sendiri dengan tema “Gerhana”. Boleh dipadukan dengan drama, teater, atau elemen kreatif lain.",
      facts: [
        ["Lokasi", "Lapangan Bawah / GOR SMA Hayatan Thayyibah"],
        ["Peserta", "5–10 orang, wajib perwakilan pangkalan dari lomba internal"],
        ["Durasi tampil", "6–7 menit"],
        ["Lagu pengiring", "Dikumpulkan ke Google Drive paling lambat 13 Januari 2027, dengan nomor urut dan nama pangkalan"],
        ["Jadwal", "13.00–14.30 WIB"]
      ],
      rules: [
        "Tarian harus hasil kreasi sendiri atau modifikasi, bukan meniru.",
        "Urutan tampil mengikuti hasil undian (spin) di zoom meeting.",
        "Peserta dipanggil per nama pangkalan. Jika belum siap setelah 3 panggilan, pindah ke urutan terakhir (−5 poin).",
        "Kostum bebas sesuai tema “Gerhana”. Peserta muslimah disarankan berhijab dan menutup aurat, tidak memakai pakaian ketat.",
        "Hadir di area tunggu 10 menit sebelum giliran tampil.",
        "Lagu tidak boleh mengandung kata kasar, unsur kebencian, atau SARA. Dilarang memakai properti berbahaya (air, api, smoke bomb, sabun, senjata tajam)."
      ],
      scoring: [
        "Kreativitas (1–25)", "Penghayatan (1–20)", "Kostum (1–25)", "Keselarasan (1–20)", "Ketepatan waktu (1–10)"
      ],
      penalties: [
        "Panggung berantakan atau properti tertinggal: −3 poin per item",
        "Telat mengirim lagu pengiring: −5 poin",
        "Durasi di luar 6–7 menit: −2 poin per 2 detik",
        "Meniru koreografi pihak lain: −20 poin",
        "Tidak menjaga sportivitas atau kedisiplinan: −15 poin",
        "Anggota non-pramuka: −15 poin",
        "Anggota dari luar pangkalan (eksternal): diskualifikasi"
      ]
    },
    {
      id: "sms", name: "SMS", icon: "flag",
      summary: "Pos Semaphore, Morse, dan Sandi-Sandi. Estafet tiga orang: membaca soal dengan semaphore, menerjemahkan ke Morse, lalu menulis jawaban dengan sandi Kotak 3.",
      facts: [
        ["Lokasi", "Eksternal (di luar kampus)"],
        ["Peserta", "3 orang per regu"],
        ["Waktu", "30 detik menghafal soal, lalu maksimal 3 menit menjawab"],
        ["Jadwal", "08.00–12.10 WIB (sesi eksternal)"]
      ],
      rules: [
        "Paket soal hanya diberikan sekali dan tidak dapat diulang. Regu memilih 1 paket dari panitia.",
        "Alat tulis dibawa peserta. Kertas dan bendera semaphore disediakan panitia.",
        "Mulut ditutup scarf pangkalan untuk mencegah komunikasi verbal.",
        "Jarak orang pertama–kedua 4,5 m; kedua–ketiga 1,5 m.",
        "Dilarang menyontek, memakai alat bantu, atau memakai kode selain gerakan semaphore (kode mata, gerak bibir, dll.)."
      ],
      scoring: [
        "Ketepatan jawaban: 18 huruf × 3 poin = 54 poin",
        "Kecepatan (maksimal 46 poin): ≤ 1:20 = 46; 1:21–1:40 = 41; 1:41–2:00 = 36; 2:01–2:20 = 31; 2:21–2:40 = 26; 2:41–3:00 = 21"
      ],
      penalties: [
        "Tidak membawa alat tulis: −10 poin",
        "Tidak jujur atau memakai alat bantu: diskualifikasi dari pos SMS"
      ]
    },
    {
      id: "p3k", name: "P3K", icon: "medkit",
      summary: "Pertolongan Pertama pada Kecelakaan. Tiga tahap: pengetahuan P3K, pembuatan tandu, dan praktik PPGD.",
      facts: [
        ["Lokasi", "Eksternal (di luar kampus)"],
        ["Pengetahuan P3K", "2 orang per regu, 2 menit per amplop (10 soal)"],
        ["Tandu", "3 orang per regu, 6 menit"],
        ["PPGD", "3 orang per regu, 3 menit praktik dan 30 detik membaca kasus"]
      ],
      rules: [
        "Pilih satu dari tiga amplop berisi 10 soal pengetahuan P3K.",
        "Bawa buku tulis, pulpen, pensil, dan penghapus. Tanpa alat tulis, soal tidak dapat dikerjakan.",
        "Tandu dibuat dari bambu (200 cm, anak bambu 60 cm) dan tambang 15 × 2 m yang disediakan panitia.",
        "Setelah 6 menit, peserta wajib mengangkat tangan, baik tandu sudah selesai maupun belum.",
        "Tandu diperiksa dengan digoyang dari dua sisi berlawanan arah. Simpul dibongkar setelah penilaian.",
        "PPGD: pilih satu dari tiga amplop berisi dua kasus. Mitela dan bidai disiapkan panitia.",
        "Peserta diberi 1 menit 30 detik untuk membuka simpul tandu dan pertolongan yang sudah dipasang."
      ],
      scoring: [
        "Pengetahuan: ketepatan +1, kecepatan menjawab benar +2, kelengkapan +2",
        "Tandu: kecepatan, kerapihan, ketepatan, kekuatan (masing-masing 1–10)",
        "PPGD: kekuatan, kerapihan, ketepatan, kecepatan (masing-masing 1–10)"
      ],
      penalties: [
        "Kecurangan saat mengerjakan soal: soal diambil dan regu didiskualifikasi dari pos P3K",
        "Menyinggung regu lain dengan yel-yel: tidak diperbolehkan"
      ]
    },
    {
      id: "pupk", name: "PUPK", icon: "brain",
      summary: "Pengetahuan Umum dan Pengetahuan Kepramukaan. Lomba cepat-tepat dengan sistem eliminasi, jawaban ditulis di papan.",
      facts: [
        ["Lokasi", "Internal (di dalam kampus)"],
        ["Peserta", "3 orang per regu"],
        ["Sistem", "Cepat-tepat dengan eliminasi. Juara 1–3 putra dan putri diambil dari tiga regu terakhir yang bertahan"],
        ["Waktu", "30 detik per soal, 1 menit untuk soal hitungan"]
      ],
      rules: [
        "Bawa alat tulis sendiri: spidol papan tulis berwarna hitam.",
        "Soal dibacakan oleh MC. Jawaban ditulis di papan yang disediakan panitia.",
        "Sebelum mulai, tulis nama regu dan asal sekolah di bagian atas papan.",
        "Dilarang membawa contekan, bekerja sama dengan regu lain, atau bertanya ke panitia dan regu lain.",
        "Regu yang salah menjawab atau masih menulis saat waktu habis akan tereliminasi.",
        "Jika terjadi seri, dibacakan soal tambahan.",
        "Sumber soal: buku panduan kepramukaan, buku saku pramuka, ensiklopedia pengetahuan umum, buku matematika SMP, buku IPA SMP, dan buku boyman."
      ],
      scoring: [
        "Ketepatan: 1 poin per soal yang dijawab benar",
        "Jika hanya satu regu yang menjawab benar, regu tersebut menjadi juara 1"
      ],
      penalties: [
        "Kecurangan dalam bentuk apa pun: regu didiskualifikasi dari pos PUPK"
      ]
    },
    {
      id: "bongpasten", name: "Bongpasten", icon: "tent",
      summary: "Bongkar Pasang Tenda Regu: menunjukkan kekompakan regu dalam memasang dan membongkar tenda.",
      facts: [
        ["Lokasi", "Eksternal (di luar kampus)"],
        ["Peserta", "8 orang per regu"],
        ["Waktu putra", "Pasang 3 menit, bongkar 1 menit"],
        ["Waktu putri", "Pasang 4 menit, bongkar 2 menit"]
      ],
      rules: [
        "Waktu dimulai saat aba-aba panitia dan berhenti saat waktu habis, tanpa tambahan waktu.",
        "Tidak boleh ada kecurangan, termasuk membawa perlengkapan tenda sendiri (diskualifikasi).",
        "Detail tenda terdiri dari 14 pasak dan 4 pasang tambang."
      ],
      scoring: [
        "Detail tenda (1–20)",
        "Kerapihan memasang dan melipat (1–20)",
        "Kecepatan bongkar pasang (1–20)",
        "Kekuatan tenda (1–20)",
        "Kekompakan (1–20)"
      ],
      penalties: [
        "Mengobrol dengan bahasa kasar: −5 poin",
        "Merobek tenda atau menghilangkan pasak: −25 poin"
      ]
    },
    {
      id: "pioneering", name: "Pioneering", icon: "rope",
      summary: "Membuat karya pionering bertema transportasi dari tongkat pramuka dan tali kering dalam waktu 70 menit.",
      facts: [
        ["Lokasi", "GOR SMA Hayatan Thayyibah (internal)"],
        ["Peserta", "8 orang per regu. Sesi putra dan putri dipisah"],
        ["Waktu", "70 menit membuat karya. Sesi putra 08.00–09.45 WIB, sesi putri 10.00–11.45 WIB"],
        ["Area", "4,5 × 4,5 meter"]
      ],
      rules: [
        "Tema transportasi, bebas sesuai kreativitas regu. Boleh membawa hiasan.",
        "Maksimal 60 tongkat. Ukuran tongkat maksimal 160 cm; anak tongkat bebas tetapi tetap dihitung sebagai 1 tongkat.",
        "Wajib memakai tali kering atau tambang pramuka. Setiap regu wajib membawa tongkat.",
        "Dilarang membawa benda tajam (gunting, cutter) dan korek api.",
        "Dilarang memakai alat bantu seperti pancung atau tambang untuk mendirikan pionering.",
        "Setelah selesai, regu menunggu di GOR sampai panitia menyatakan lomba selesai.",
        "Penilaian juri 15 menit, lalu 20 menit untuk membongkar pionering."
      ],
      scoring: [
        "Kreativitas", "Kekuatan", "Kecepatan", "Kerapihan", "Kerumitan"
      ],
      penalties: [
        "Membawa benda tajam atau korek api: −5 poin",
        "Yel-yel atau kata kasar yang merendahkan: −3 poin",
        "Keluar dari garis pembatas: −2 poin",
        "Meninggalkan area sebelum lomba dinyatakan selesai: −2 poin",
        "Tongkat melebihi 60: kelebihannya diambil panitia dan dikenai pengurangan poin besar"
      ]
    },
    {
      id: "yel-yel", name: "Yel-Yel", icon: "megaphone",
      summary: "Yel-yel bertema “Gerhana Matahari”, ditampilkan bersama oleh seluruh anggota regu dan dinilai juri.",
      facts: [
        ["Lokasi", "Pos Yel-Yel di lingkungan kampus SMA Pesantren Terpadu Hayatan Thayyibah"],
        ["Peserta", "Pangkalan mengirim minimal 2 dan maksimal 4 regu"],
        ["Durasi", "Maksimal 3 menit (toleransi 15 detik)"],
        ["Jadwal", "14.30–16.00 WIB"]
      ],
      rules: [
        "Yel-yel dibuat dan dikembangkan oleh masing-masing regu. Boleh memakai lagu (bukan dari sound), tepukan, gerakan, jargon, atau formasi.",
        "Yel-yel harus mencerminkan identitas dan semangat regu.",
        "Dilarang mengandung unsur SARA, penghinaan, perundungan, pornografi, kekerasan, atau kata kasar.",
        "Properti sederhana dan aman boleh digunakan.",
        "Setelah tampil, dilanjutkan battle yel-yel antar pangkalan.",
        "Panitia berhak menghentikan penampilan yang tidak sesuai SOP."
      ],
      scoring: [
        "Kekompakan (1–25)",
        "Keselarasan vokal: artikulasi, kekuatan suara, intonasi, variasi, keseragaman, penghayatan (1–30)",
        "Kreativitas (1–25)",
        "Ketepatan waktu (1–20)"
      ],
      penalties: [
        "Melanggar persyaratan: −5 poin",
        "Melanggar waktu: −1 poin tiap 5 detik"
      ]
    },
    {
      id: "lkbbt", name: "LKBBT", icon: "group",
      summary: "Lomba Kecakapan Baris-Berbaris Tongkat. Satu regu membawakan 30 gerakan PBB dalam 8 menit.",
      facts: [
        ["Lokasi", "Di depan Masjid Abrurahman Bin Auf (internal)"],
        ["Peserta", "7 orang per regu: 6 pasukan dan 1 komandan, dari satu pangkalan"],
        ["Waktu", "8 menit"],
        ["Lapangan", "Panjang 20 m × lebar 12 m"]
      ],
      rules: [
        "Gerakan PBB sesuai Perpang No. 58 Tahun 2018 dan Jukran PBB Tongkat Kwarnas 1981.",
        "30 gerakan dilakukan berurutan, dari “Berkumpul” sampai “Bubar”.",
        "Waktu dimulai saat komandan memasuki kotak dan berhenti saat hentakan bubar.",
        "Waktu tetap berjalan jika ada peserta pingsan. Peserta akan dievakuasi panitia atau tim medis.",
        "Tidak boleh memakai aksesori. Setiap regu membawa tongkat sendiri, terpisah dari tongkat pionering."
      ],
      scoring: [
        "Pasukan: kerapihan, ketepatan, kekompakan, kelengkapan anggota",
        "Variasi formasi: kekompakan, kreativitas gerakan",
        "Komandan: sikap, intonasi aba-aba, penguasaan materi, penguasaan lapangan"
      ],
      penalties: [
        "Menginjak garis pembatas: −2 poin per injakan",
        "Salah gerakan: −3 poin per orang",
        "Melebihi waktu: −2 poin per detik",
        "Gerakan tidak sesuai urutan: −2 poin",
        "Anggota tidak lengkap: −5 poin per anggota",
        "Mengejek, bertengkar, memakai komandan atau anggota yang sama, atau kecurangan: diskualifikasi"
      ]
    },
    {
      id: "kim", name: "KIM", icon: "target",
      summary: "Kemampuan Indera Manusia. Peserta menebak benda lewat perabaan, rasa, dan suara di tiga pos.",
      facts: [
        ["Lokasi", "Eksternal (di luar kampus)"],
        ["Peserta", "3 orang per regu"],
        ["Waktu tiap pos", "30 detik berpikir, 30 detik menulis jawaban"],
        ["Jadwal", "08.00–12.10 WIB (sesi eksternal)"]
      ],
      rules: [
        "Pos Peraba: menebak benda di dalam kotak. Jika jawaban salah, tidak ada pengulangan.",
        "Pos Perasa: mencicipi minuman hanya satu kali.",
        "Pos Pendengar: mendengarkan audio. Jika jawaban pertama tidak dijawab, audio kedua diputar dengan sisa waktu.",
        "Dilarang meminta atau menerima bantuan dari regu mana pun.",
        "Peserta yang alergi bahan tertentu wajib memberi tahu panitia sebelum kegiatan dimulai."
      ],
      scoring: [
        "Ketepatan jawaban: bobot 80% (sesuai kunci jawaban)",
        "Ketelitian dan konsentrasi: bobot 20% (mengikuti instruksi dengan tepat)"
      ],
      penalties: [
        "Melihat benda di Pos Peraba sebelum diizinkan, atau memberi kode ke peserta lain: pelanggaran tata tertib",
        "Pelanggaran tata tertib dapat dikenai pengurangan nilai atau sanksi"
      ]
    },
    {
      id: "video-kreatif", name: "Video Kreatif", icon: "camera",
      summary: "Video 1–3 menit tentang persiapan pangkalan sebelum LARGALANG 21, dengan tema “Pantang menyerah menghadapi rintangan”.",
      facts: [
        ["Peserta", "1 video per pangkalan (tingkat SMP/MTs sederajat)"],
        ["Durasi", "1–3 menit, rasio 16:9 landscape"],
        ["Batas pengumpulan", "14 Januari 2027"],
        ["Wajib", "Memakai Lagu LARGALANG dan menampilkan logo di bagian atas tengah"]
      ],
      rules: [
        "Video berisi proses persiapan pangkalan dan unsur kebersamaan serta kekompakan dalam menghadapi rintangan.",
        "Diunggah di akun Instagram pangkalan (tidak boleh private) dan berkolaborasi dengan @largalangofficial.",
        "Logo, lagu, dan tempat pengumpulan tersedia di Google Drive panitia (tautan ada di Juklak).",
        "Dilarang mengandung SARA, pornografi, politik, mengumpat, atau kebencian."
      ],
      scoring: [
        "Estetika visual (1–20)",
        "Kualitas audio, editing, dan visual (1–20)",
        "Makna dan isi cerita (1–20)",
        "Kreativitas ide dan konsep (1–20)",
        "Orisinalitas dan keaslian (1–20)"
      ],
      penalties: [
        "Diskualifikasi: plagiarisme, melewati batas pengumpulan, melanggar syarat, atau memakai jasa edit, templat, dan AI"
      ]
    }
  ],

  // Penghargaan (Juklak bagian D).
  awards: [
    "Juara Umum",
    "Juara 1, 2 & 3 Mata Lomba Pramuka",
    "Yel-Yel Terbaik",
    "Kostum Ter-unik",
    "Video Kreatif Terbaik",
    "Tari Kreasi Terbaik",
    "Pengirim Regu Terbanyak"
  ],
  // Fasilitas peserta (Juklak Ketentuan Umum poin 8).
  facilities: [
    "Kartu Tanda Regu", "Sertifikat", "Snack box", "Badge",
    "Cinderamata (per sekolah)", "Piala dan uang pembinaan untuk pemenang"
  ],

  // Tanggal penting. status dihitung otomatis. date: null = belum dikonfirmasi.
  schedule: [
    { title: "Pendaftaran dibuka", date: "2026-11-17", time: null, note: "Pendaftaran regu dimulai." },
    { title: "Batas akhir pendaftaran", date: "2027-01-01", time: null, note: "Pendaftaran regu ditutup." },
    { title: "Technical meeting", date: null, time: "09.00 WIB", note: "Tanggal akan ditentukan panitia. Ruang Multimedia, Kampus SMA Pesantren Terpadu Hayatan Thayyibah." },
    { title: "Batas lagu pengiring Tari Kreasi", date: "2027-01-13", time: null, note: "Kumpulkan lagu ke Google Drive panitia." },
    { title: "Batas pengumpulan video kreatif", date: "2027-01-14", time: null, note: "Unggah video sesuai syarat." },
    { title: "Hari pelaksanaan LARGALANG XXI", date: "2027-01-16", time: "06.30 WIB – selesai", note: "Kampus SMA Pesantren Terpadu Hayatan Thayyibah." }
  ],

  // Pengumuman resmi. Tambahkan item baru di PALING ATAS.
  news: [],

  // FAQ. Jawaban diambil dari Juklak. null = belum dijawab panitia.
  faq: [
    { q: "Siapa yang boleh mengikuti LARGALANG XXI?",
      a: "Pramuka Penggalang SMP/MTs sederajat se-Jawa Barat dan Banten. Peserta harus tercatat sebagai siswa SMP/MTs dan sederajat." },
    { q: "Berapa biaya pendaftaran?",
      a: "Rp220.000 per regu, dibayar saat pendaftaran." },
    { q: "Kapan pendaftaran dibuka?",
      a: "Pendaftaran dibuka 17 November 2026 dan ditutup 1 Januari 2027." },
    { q: "Bagaimana cara mendaftar?",
      a: "Daftar melalui formulir online lewat tombol Daftar Regu. Sekolah yang kendala online dapat mendaftar secara offline dengan menghubungi panitia terlebih dahulu." },
    { q: "Berapa jumlah peserta per regu dan per sekolah?",
      a: "Minimal 2 regu per sekolah atau gudep, dengan 8 orang per regu. Setiap mata lomba memiliki ketentuan jumlah peserta sendiri; lihat detailnya di bagian Mata Lomba." },
    { q: "Dokumen apa saja yang diperlukan?",
      a: "Surat Rekomendasi dari Kepala Sekolah atau Ka. Mabigus, serta data peserta yang diserahkan saat technical meeting atau sebelum upacara pembukaan." },
    { q: "Apakah technical meeting wajib?",
      a: "Ya. Technical meeting pukul 09.00 WIB dan boleh diwakilkan oleh 1 pembimbing dan 2 perwakilan peserta per pangkalan." },
    { q: "Mata lomba apa saja yang diperlombakan?",
      a: "Tari Kreasi, SMS, P3K, PUPK, Bongpasten, Pioneering, Yel-Yel, LKBBT, KIM, dan Video Kreatif." },
    { q: "Di mana panduan lengkapnya?",
      a: "Unduh Juklak-Juknis LARGALANG XXI (PDF) di bagian Pendaftaran atau di detail tiap mata lomba." }
  ],

  // Sponsor — kosongkan sampai dikonfirmasi panitia.
  sponsors: [],

  mediaPartners: [
    { name: "EventSukabumi", logo: "assets/img/partners/eventsukabumi.webp" },
    { name: "Info Pramuka", logo: "assets/img/partners/infopramuka.webp" },
    { name: "Cerita Pramuka", logo: "assets/img/partners/ceritapramuka.webp" },
    { name: "LP", logo: "assets/img/partners/lp.webp" },
    { name: "Gerakan Pramuka", logo: "assets/img/partners/gerakanpramuka.webp" }
  ]
};
