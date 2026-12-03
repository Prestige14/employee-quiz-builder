import type { DemoPresetBank, PresetKey } from "./types";

export const ID_DEMO_BANKS: Record<PresetKey, DemoPresetBank> = {
  agent_skills: {
    title: "Kompetensi Unggulan Agen Properti 2025 (99 Group)",
    description:
      "Mengukur kesiapan konsultan dan agen properti Rumah123 / 99 Group dalam optimasi listing digital, konsultasi negosiasi, CRM proptech, dan etika kepatuhan transaksi.",
    questions: [
      {
        difficulty: "Junior",
        category: "Optimasi Listing Digital",
        question:
          "Saat menayangkan listing rumah tapak di Rumah123, struktur judul mana yang paling efektif menarik calon pembeli serius?",
        options: [
          {
            id: "A",
            text: "Kalimat huruf kapital semua dengan banyak tanda seru tanpa spesifikasi unit",
          },
          {
            id: "B",
            text: "Menyebutkan jenis properti, keunggulan utama (misal hook atau dekat MRT), kecamatan/kawasan, dan status sertifikat",
          },
          {
            id: "C",
            text: "Hanya menuliskan nama developer tanpa jumlah kamar tidur atau luas tanah",
          },
          {
            id: "D",
            text: "Menyalin judul template yang sama persis untuk puluhan listing berbeda",
          },
        ],
        correctOptionId: "B",
        explanation:
          "Calon pembeli properti dengan niat beli tinggi mencari kejelasan lokasi, keunggulan unit, serta kepastian legalitas seperti SHM. Judul yang spesifik meningkatkan relevansi pencarian dan kepercayaan dibanding judul clickbait.",
      },
      {
        difficulty: "Junior",
        category: "Optimasi Listing Digital",
        question:
          "Mengapa mengunggah foto interior berformat lanskap yang terang serta denah ruangan (floor plan) lebih unggul dibanding hanya foto fasad depan?",
        options: [
          {
            id: "A",
            text: "Denah membantu pembeli mengevaluasi tata ruang sebelum survei lokasi, sehingga mengurangi survei yang tidak cocok",
          },
          {
            id: "B",
            text: "Portal otomatis menghapus listing yang memiliki kurang dari 50 foto",
          },
          {
            id: "C",
            text: "Denah menggantikan fungsi pengukuran resmi oleh BPN saat balik nama",
          },
          {
            id: "D",
            text: "Foto tampak depan dilarang oleh aturan periklanan properti Indonesia",
          },
        ],
        correctOptionId: "A",
        explanation:
          "Transparansi visual memudahkan calon pembeli melakukan kurasi awal berdasarkan alur ruangan, pencahayaan, dan proporsi bangunan. Hasilnya, lead yang masuk lebih terukur dan jadwal survei lebih produktif.",
      },
      {
        difficulty: "Mid",
        category: "Analitik CRM & PropTech",
        question:
          "Sebuah pesan WhatsApp dari pencari properti di Rumah123 masuk pukul 10.15 WIB menanyakan simulasi KPR townhouse Rp 1,8 miliar. Apa respons awal terbaik?",
        options: [
          {
            id: "A",
            text: "Menunggu 48 jam agar semua pesan mingguan dibalas sekaligus",
          },
          {
            id: "B",
            text: "Hanya mengirim file PDF daftar harga tanpa pertanyaan lanjutan",
          },
          {
            id: "C",
            text: "Membalas dalam hitungan menit untuk konfirmasi ketersediaan unit, mengajukan 2 pertanyaan kebutuhan singkat, dan menawarkan opsi jadwal survei",
          },
          {
            id: "D",
            text: "Meminta pembeli menandatangani PPJB sebelum memberi tahu lokasi klaster",
          },
        ],
        correctOptionId: "C",
        explanation:
          "Kecepatan respons awal (speed-to-lead) sangat memengaruhi konversi menuju survei lokasi. Menggabungkan respons cepat, penggalian kebutuhan singkat, dan tawaran jadwal survei menjaga momentum komunikasi.",
      },
      {
        difficulty: "Mid",
        category: "Analitik CRM & PropTech",
        question:
          "Listing seorang agen meraih 120 penayangan dalam dua minggu namun hanya menghasilkan 1 pertanyaan masuk. Langkah evaluasi pertama yang paling tepat adalah?",
        options: [
          {
            id: "A",
            text: "Membuat lima listing duplikat dengan nomor telepon berbeda",
          },
          {
            id: "B",
            text: "Meninjau daya saing harga terhadap unit sejenis di sekitar, memperjelas spesifikasi legal/pajak, serta memperbarui foto utama dan deskripsi",
          },
          {
            id: "C",
            text: "Menaikkan harga jual sebesar 20% agar terkesan lebih eksklusif",
          },
          {
            id: "D",
            text: "Menonaktifkan kontak WhatsApp dan hanya menerima telepon tengah malam",
          },
        ],
        correctOptionId: "B",
        explanation:
          "Tayangan tinggi dengan konversi pesan rendah umumnya menandakan ketidaksesuaian harga pasar, deskripsi kurang meyakinkan, atau foto sampul kurang kuat. Duplikasi listing justru menurunkan skor kualitas.",
      },
      {
        difficulty: "Senior",
        category: "Analitik CRM & PropTech",
        question:
          "Bagaimana tim agensi properti papan atas pada 2025 melakukan segmentasi prospek di CRM untuk memaksimalkan tingkat penutupan (closing)?",
        options: [
          {
            id: "A",
            text: "Berdasarkan urutan abjad nama depan calon pembeli",
          },
          {
            id: "B",
            text: "Berdasarkan kesiapan beli (target waktu, kesiapan dana tunai atau pra-kualifikasi KPR, serta area incaran) dengan ritme follow-up berbeda",
          },
          {
            id: "C",
            text: "Langsung menghapus semua kontak yang tidak langsung membayar pada telepon pertama",
          },
          {
            id: "D",
            text: "Mengirim siaran promo harian yang identik kepada end-user maupun investor institusi",
          },
        ],
        correctOptionId: "B",
        explanation:
          "Siklus keputusan beli properti di Indonesia sering memakan waktu berminggu-minggu hingga berbulan-bulan. Segmentasi berbasis kesiapan finansial dan urgensi membantu agen memprioritaskan pembeli siap transaksi sambil merawat prospek jangka menengah.",
      },
      {
        difficulty: "Junior",
        category: "Konsultasi Klien & Negosiasi",
        question:
          "Pada telepon awal, calon pembeli berkata hanya mencari 'rumah bagus di Jakarta Selatan di bawah Rp 3 miliar'. Pertanyaan konsultatif mana yang paling membantu?",
        options: [
          {
            id: "A",
            text: "'Bapak/Ibu mau bayar tunai hari ini atau besok?'",
          },
          {
            id: "B",
            text: "'Untuk aktivitas harian, mana yang paling diprioritaskan: dekat akses MRT/kantor, dekat sekolah, jumlah kamar tidur, atau siap huni tanpa renovasi?'",
          },
          {
            id: "C",
            text: "'Mengapa Bapak/Ibu belum membeli rumah sejak tahun lalu?'",
          },
          {
            id: "D",
            text: "'Boleh minta PIN rekening bank agar saya bisa cek saldo Anda?'",
          },
        ],
        correctOptionId: "B",
        explanation:
          "Menggali prioritas antara akses komuter, jumlah kamar, dan kondisi bangunan mengubah anggaran umum menjadi daftar pendek unit yang relevan, sekaligus memposisikan agen sebagai konsultan tepercaya.",
      },
      {
        difficulty: "Mid",
        category: "Konsultasi Klien & Negosiasi",
        question:
          "Pemilik rumah sekunder bersikeras memasang harga 25% di atas transaksi terbaru di klaster yang sama. Pendekatan konsultatif terbaik adalah?",
        options: [
          {
            id: "A",
            text: "Menyajikan data Comparative Market Analysis (CMA) berisi unit pembanding aktif, harga transaksi wajar, dan dampak overpricing terhadap lamanya waktu jual",
          },
          {
            id: "B",
            text: "Mengiyakan di depan pemilik, lalu diam-diam menyuruh pembeli menawar 30% lebih rendah tanpa sepengetahuan pemilik",
          },
          {
            id: "C",
            text: "Tidak melaporkan masukan pasar dari calon pembeli selama 90 hari",
          },
          {
            id: "D",
            text: "Memasang iklan dengan harga jauh lebih rendah tanpa izin pemilik",
          },
        ],
        correctOptionId: "A",
        explanation:
          "Data pasar objektif seperti pembanding listing aktif dan riwayat transaksi sejenis membantu pemilik menyelaraskan ekspektasi secara rasional tanpa konfrontasi dan tetap menjaga etika profesi.",
      },
      {
        difficulty: "Senior",
        category: "Konsultasi Klien & Negosiasi",
        question:
          "Ketika selisih tawar-menawar pembeli dan penjual tinggal Rp 100 juta pada rumah seharga Rp 2,5 miliar, tuas negosiasi legal apa yang sering menjembatani kesepakatan?",
        options: [
          {
            id: "A",
            text: "Menghindari PPAT dan cukup memakai kuitansi tulisan tangan untuk menghemat biaya",
          },
          {
            id: "B",
            text: "Menyesuaikan skema termin pembayaran/DP lebih cepat, memasukkan kelengkapan semi-furnished (AC/kitchen set), atau mengatur jadwal serah terima yang fleksibel",
          },
          {
            id: "C",
            text: "Menulis harga AJB jauh di bawah NJOP untuk menghindari kewajiban pajak",
          },
          {
            id: "D",
            text: "Menyampaikan angka kesepakatan yang berbeda kepada penjual dan pembeli",
          },
        ],
        correctOptionId: "B",
        explanation:
          "Pertukaran nilai non-harga—seperti percepatan pencairan uang muka, serah terima yang mengakomodasi jadwal pindah penjual, atau penyerahan perabot terpasang—sering menutup selisih harga secara sah dan saling menguntungkan.",
      },
      {
        difficulty: "Mid",
        category: "Konsultasi Klien & Negosiasi",
        question:
          "Mengapa pra-kualifikasi kesiapan KPR pembeli sebelum tur beberapa properti menjadi keterampilan penting agen di tahun 2025?",
        options: [
          {
            id: "A",
            text: "Agar pencarian unit sesuai dengan kemampuan DP, perkiraan appraisal bank, dan status SLIK OJK sehingga risiko batal akad di tahap akhir bisa ditekan",
          },
          {
            id: "B",
            text: "Karena agen berwenang menyetujui atau menolak kredit atas nama Bank Indonesia",
          },
          {
            id: "C",
            text: "Agar pembeli dibebaskan dari kewajiban membayar BPHTB saat AJB",
          },
          {
            id: "D",
            text: "Supaya agen bisa mewajibkan biaya konsultasi non-refundable sebelum survei",
          },
        ],
        correctOptionId: "A",
        explanation:
          "Penolakan KPR di tahap akhir akibat rasio cicilan (DSR) atau catatan SLIK OJK membuang waktu seluruh pihak. Penyelarasan kapasitas pembiayaan sejak awal menjaga rasio keberhasilan transaksi.",
      },
      {
        difficulty: "Junior",
        category: "Kepatuhan & Etika Pasar",
        question:
          "Sebelum mempromosikan rumah sekunder dengan klaim 'Legalitas Aman / Siap Akad', verifikasi dokumen minimum apa yang wajib dilakukan agen?",
        options: [
          {
            id: "A",
            text: "Tidak perlu cek dokumen; cukup percaya keterangan lisan tetangga sekitar",
          },
          {
            id: "B",
            text: "Memeriksa salinan sertifikat (SHM/SHGB), bukti bayar PBB-P2 terakhir, identitas pemilik, serta memastikan apakah sertifikat sedang dijaminkan di bank",
          },
          {
            id: "C",
            text: "Hanya melihat penanda lokasi pada unggahan media sosial pemilik",
          },
          {
            id: "D",
            text: "Menunggu sampai pembeli mentransfer 100% harga rumah ke rekening pribadi agen",
          },
        ],
        correctOptionId: "B",
        explanation:
          "Peninjauan awal atas sertifikat, status PBB, kewenangan pemilik, dan status agunan bank mencegah sengketa kepemilikan ganda atau kendala blokir saat berkas masuk ke PPAT.",
      },
      {
        difficulty: "Mid",
        category: "Kepatuhan & Etika Pasar",
        question:
          "Berdasarkan standar etika profesi (seperti AREBI) dan kebijakan listing terverifikasi 99 Group, bagaimana spesifikasi listing harus disajikan?",
        options: [
          {
            id: "A",
            text: "Mengedit foto dengan AI untuk menghapus SUTET atau jalan sempit di depan rumah",
          },
          {
            id: "B",
            text: "Mencantumkan luas tanah/bangunan (LT/LB) akurat, foto asli unit tersebut, status legalitas jujur, dan persetujuan pemasaran dari pemilik",
          },
          {
            id: "C",
            text: "Memasang iklan unit fiktif 40% di bawah pasar semata-mata untuk memancing nomor telepon",
          },
          {
            id: "D",
            text: "Menulis status SHM padahal unit masih berupa PPJB induk developer yang belum pecah",
          },
        ],
        correctOptionId: "B",
        explanation:
          "Keakuratan ukuran, foto asli unit, keterbukaan status hukum, dan izin pemilik menjaga kredibilitas agen maupun portal serta mencegah penalti akibat praktik listing pancingan.",
      },
      {
        difficulty: "Senior",
        category: "Kepatuhan & Etika Pasar",
        question:
          "Dalam transaksi co-broking lintas kantor agen, langkah apa yang mencegah hampir seluruh potensi sengketa pembagian komisi?",
        options: [
          {
            id: "A",
            text: "Membahas pembagian komisi secara lisan setelah AJB selesai ditandatangani",
          },
          {
            id: "B",
            text: "Menandatangani perjanjian co-broking tertulis sejak awal yang mengatur rasio komisi, registrasi/perlindungan klien, dan syarat pencairan fee",
          },
          {
            id: "C",
            text: "Menyembunyikan identitas pembeli hingga dana KPR cair ke penjual",
          },
          {
            id: "D",
            text: "Meminta pembeli membayar komisi ganda di luar kesepakatan pemilik",
          },
        ],
        correctOptionId: "B",
        explanation:
          "Kesepakatan tertulis sebelum survei bersama memberikan kepastian hukum bagi kedua prinsipal kantor mengenai perlindungan prospek dan pemicu pembayaran komisi.",
      },
      {
        difficulty: "Senior",
        category: "Optimasi Listing Digital",
        question:
          "Pada 2025, video vertikal singkat (Reels/TikTok/Shorts) kerap dipadukan dengan listing portal. Elemen apa yang membuat video tur properti efektif mengonversi calon pembeli serius?",
        options: [
          {
            id: "A",
            text: "Musik keras selama tiga menit tanpa informasi kawasan, kisaran harga, maupun alur ruang",
          },
          {
            id: "B",
            text: "Pembuka yang jelas (kawasan, rentang harga, nilai jual utama), alur tur ruangan yang stabil dan terang, serta ajakan langsung menuju listing terverifikasi",
          },
          {
            id: "C",
            text: "Merekam wajah agen di dalam mobil tanpa memperlihatkan bagian dalam rumah",
          },
          {
            id: "D",
            text: "Sengaja menyembunyikan kamar tidur dan dapur agar penonton terpaksa menelepon",
          },
        ],
        correctOptionId: "B",
        explanation:
          "Video singkat efektif menjaring perhatian di tahap awal, sementara penyampaian lokasi, kisaran harga, tata ruang nyata, dan tautan ke detail listing menyaring penonton menjadi lead berkualitas.",
      },
      {
        difficulty: "Mid",
        category: "Optimasi Listing Digital",
        question:
          "Bagaimana agen sebaiknya memperbarui status listing di Rumah123 segera setelah tanda jadi mengikat atau PPJB ditandatangani?",
        options: [
          {
            id: "A",
            text: "Membiarkannya tetap aktif enam bulan lagi sebagai umpan lead murah",
          },
          {
            id: "B",
            text: "Segera memperbarui status menjadi terjual/dalam proses transaksi dan mengarahkan pertanyaan baru secara transparan ke unit pembanding yang tersedia",
          },
          {
            id: "C",
            text: "Menaikkan harga listing 50% agar tidak ada yang menghubungi",
          },
          {
            id: "D",
            text: "Tetap menerima tanda jadi kedua dari pembeli lain untuk unit yang sama",
          },
        ],
        correctOptionId: "B",
        explanation:
          "Memperbarui status inventori yang sudah terjual menjaga akurasi data portal dan membuka peluang konsultasi etis ke properti sebanding yang masih tersedia.",
      },
      {
        difficulty: "Junior",
        category: "Analitik CRM & PropTech",
        question:
          "Kebiasaan pasca-survei (after-viewing) mana yang paling konsisten meningkatkan rasio closing agen?",
        options: [
          {
            id: "A",
            text: "Mengirim rangkuman terstruktur dalam 24 jam berisi poin plus-minus yang dibahas, simulasi KPR atau info dokumen legal, dan usulan langkah berikutnya",
          },
          {
            id: "B",
            text: "Menunggu pembeli menelepon kembali jika masih ingat nama agen",
          },
          {
            id: "C",
            text: "Menghapus catatan kebutuhan klien segera setelah meninggalkan lokasi survei",
          },
          {
            id: "D",
            text: "Mengirim pesan menanyakan transfer DP setiap dua jam tanpa konteks baru",
          },
        ],
        correctOptionId: "A",
        explanation:
          "Ringkasan 24 jam membantu pembeli meninjau ulang nilai properti secara objektif selagi kesan survei masih segar dan menjaga jalur diskusi tetap profesional.",
      },
    ],
  },

  jakarta_market: {
    title: "Dinamika Pasar Properti Jakarta & Jabodetabek",
    description:
      "Menguji pemahaman tentang pergeseran sub-pasar Jakarta, katalis infrastruktur TOD, pengaruh kebijakan makroekonomi KPR, serta dinamika pasar primer vs sekunder.",
    questions: [
      {
        difficulty: "Junior",
        category: "Sub-Pasar Jakarta & Tren TOD",
        question:
          "Jaringan transportasi massal mana yang paling langsung memperkuat permintaan hunian berorientasi transit (TOD) di koridor timur dan selatan Jabodetabek seperti Bekasi, Cibubur, dan Dukuh Atas?",
        options: [
          {
            id: "A",
            text: "Terminal feri antarpulau di Kepulauan Seribu",
          },
          {
            id: "B",
            text: "LRT Jabodebek yang terintegrasi dengan MRT Jakarta dan simpul TransJakarta",
          },
          {
            id: "C",
            text: "Jalur rel khusus kargo peti kemas di dalam Pelabuhan Tanjung Priok",
          },
          {
            id: "D",
            text: "Jalur sepeda tanpa tol di Jakarta Utara",
          },
        ],
        correctOptionId: "B",
        explanation:
          "Koneksi LRT Jabodebek dari Bekasi dan Cibubur ke simpul Dukuh Atas yang terhubung dengan MRT, KRL, dan TransJakarta meningkatkan daya tarik kawasan TOD sepanjang koridor stasiun.",
      },
      {
        difficulty: "Mid",
        category: "Sub-Pasar Jakarta & Tren TOD",
        question:
          "Dalam pemantauan pasar Jabodetabek di Rumah123, mengapa pencari rumah tapak keluarga kelas menengah sering beralih ke kota mandiri penyangga seperti BSD City, Alam Sutera, atau Bekasi/Depok?",
        options: [
          {
            id: "A",
            text: "Karena Jakarta Pusat melarang seluruh penjualan tanah hunian untuk WNI",
          },
          {
            id: "B",
            text: "Tingginya harga tanah di inti Jakarta mendorong end-user mencari luas bangunan lebih lega, fasilitas keluarga, dan akses tol/rel di kota mandiri",
          },
          {
            id: "C",
            text: "Kota mandiri penyangga dibebaskan dari pajak BPHTB dan PBB selamanya",
          },
          {
            id: "D",
            text: "Rumah di kota penyangga otomatis mendapat status bebas biaya pemeliharaan",
          },
        ],
        correctOptionId: "B",
        explanation:
          "Kelangkaan lahan dan harga per meter persegi yang tinggi di Jakarta membuat rumah tapak berukuran keluarga lebih terjangkau di kota mandiri terencana di sekitar Jabodetabek.",
      },
      {
        difficulty: "Senior",
        category: "Sub-Pasar Jakarta & Tren TOD",
        question:
          "Saat membandingkan apartemen tepat di sebelah stasiun MRT Jakarta Selatan dengan menara non-transit berjarak 4 km, keunggulan struktural apa yang menopang aset TOD?",
        options: [
          {
            id: "A",
            text: "Pembebasan penuh iuran pengelolaan lingkungan (IPL) oleh pemerintah kota",
          },
          {
            id: "B",
            text: "Kedalaman permintaan penyewa pekerja CBD dan ekspatriat yang mengutamakan kepastian waktu tempuh, sehingga okupansi lebih tangguh",
          },
          {
            id: "C",
            text: "Jaminan imbal hasil sewa bersih 15% per tahun dari pemda",
          },
          {
            id: "D",
            text: "Konversi otomatis SHMSRS menjadi SHM tapak setelah lima tahun",
          },
        ],
        correctOptionId: "B",
        explanation:
          "Akses jalan kaki ke stasiun MRT/LRT memperluas basis penyewa profesional yang menghindari kemacetan, menjaga tingkat keterisian lebih stabil saat pasokan apartemen kompetitif.",
      },
      {
        difficulty: "Junior",
        category: "Makroekonomi & Insentif KPR",
        question:
          "Bagaimana penurunan suku bunga acuan Bank Indonesia (BI-Rate) secara berkelanjutan umumnya memengaruhi pasar hunian Jakarta dalam beberapa kuartal berikutnya?",
        options: [
          {
            id: "A",
            text: "Memaksa semua developer menghentikan peluncuran proyek baru",
          },
          {
            id: "B",
            text: "Menurunkan biaya dana perbankan secara bertahap sehingga bunga promo/floating KPR lebih kompetitif dan daya beli kredit meningkat",
          },
          {
            id: "C",
            text: "Menaikkan tarif BPHTB dari 5% menjadi 15%",
          },
          {
            id: "D",
            text: "Menghapus kewajiban pemeriksaan SLIK OJK di seluruh bank",
          },
        ],
        correctOptionId: "B",
        explanation:
          "Karena mayoritas pembelian rumah tapak di Indonesia memanfaatkan KPR, pelonggaran suku bunga acuan bertahap meringankan beban cicilan dan memperluas kemampuan pinjam pembeli.",
      },
      {
        difficulty: "Mid",
        category: "Makroekonomi & Insentif KPR",
        question:
          "Apa tujuan utama insentif PPN DTP (Pajak Pertambahan Nilai Ditanggung Pemerintah) untuk sektor properti residensial di Indonesia?",
        options: [
          {
            id: "A",
            text: "Menanggung PPN atas pembelian unit baru siap huni (ready stock) dari pengembang terdaftar sesuai batas harga dan tenggat serah terima guna mendorong serapan pasar primer",
          },
          {
            id: "B",
            text: "Membebaskan transaksi rumah sekunder antarperorangan dari PPh Final",
          },
          {
            id: "C",
            text: "Menggantikan Persetujuan Bangunan Gedung (PBG) untuk gudang industri",
          },
          {
            id: "D",
            text: "Menghapus seluruh biaya akta PPAT di DKI Jakarta",
          },
        ],
        correctOptionId: "A",
        explanation:
          "PPN DTP meringankan beban pajak pembelian rumah baru siap huni sesuai ketentuan batas harga dan periode serah terima pemerintah, sehingga mempercepat penyerapan stok pengembang.",
      },
      {
        difficulty: "Senior",
        category: "Makroekonomi & Insentif KPR",
        question:
          "Mengapa pelonggaran rasio Loan-to-Value / Financing-to-Value (LTV/FTV) oleh Bank Indonesia berdampak berbeda bagi pembeli pertama berpenghasilan tetap dibanding investor tunai?",
        options: [
          {
            id: "A",
            text: "LTV/FTV longgar memungkinkan bank menawarkan pembiayaan hingga DP 0% bagi debitur memenuhi syarat, menurunkan hambatan dana awal bagi pembeli berpenghasilan stabil",
          },
          {
            id: "B",
            text: "LTV/FTV membatasi pembeli tunai maksimal membeli satu properti per dekade",
          },
          {
            id: "C",
            text: "LTV/FTV mengatur tinggi maksimal gedung pencakar langit di SCBD",
          },
          {
            id: "D",
            text: "LTV/FTV mewajibkan bank menghapus bunga cicilan selama 10 tahun",
          },
        ],
        correctOptionId: "A",
        explanation:
          "Batas LTV/FTV yang lebih tinggi menekan kewajiban uang muka awal bagi pekerja dengan arus kas bulanan sehat tetapi tabungan terbatas, sedangkan pembeli tunai keras tidak bergantung pada plafon kredit.",
      },
      {
        difficulty: "Junior",
        category: "Dinamika Primer vs Sekunder",
        question:
          "Apa perbedaan utama antara membeli unit primer (baru dari developer) dibanding rumah sekunder (milik perorangan) di Jakarta?",
        options: [
          {
            id: "A",
            text: "Unit primer selalu langsung memiliki SHM pecah pada hari pemesanan",
          },
          {
            id: "B",
            text: "Pasar primer menawarkan skema bayar bertahap/promo developer (serta ketentuan PPN), sedangkan pasar sekunder memungkinkan negosiasi langsung dengan pemilik dan pengecekan kondisi lingkungan eksisting",
          },
          {
            id: "C",
            text: "Rumah sekunder tidak dapat dibiayai menggunakan fasilitas KPR bank",
          },
          {
            id: "D",
            text: "Hanya unit primer yang membutuhkan Akta Jual Beli (AJB) untuk balik nama",
          },
        ],
        correctOptionId: "B",
        explanation:
          "Proyek primer unggul di opsi cicilan developer, garansi bangunan baru, dan promo pajak seperti PPN DTP, sementara properti sekunder menawarkan lingkungan yang sudah hidup dan fleksibilitas negosiasi harga.",
      },
      {
        difficulty: "Mid",
        category: "Dinamika Primer vs Sekunder",
        question:
          "Mengapa harga per meter persegi apartemen sekunder di Jakarta terkadang lebih rendah dibanding proyek primer baru di kawasan berdekatan?",
        options: [
          {
            id: "A",
            text: "Apartemen sekunder dilarang secara hukum untuk disewakan kembali",
          },
          {
            id: "B",
            text: "Faktor usia gedung, kebutuhan renovasi unit, tingkat urgensi penjual perorangan, serta melimpahnya stok jual kembali menciptakan ruang diskon dibanding harga rilis developer",
          },
          {
            id: "C",
            text: "Perbankan menolak menilai apartemen strata sekunder di atas Rp 100 juta",
          },
          {
            id: "D",
            text: "Apartemen sekunder tidak memiliki hak atas tanah bersama sama sekali",
          },
        ],
        correctOptionId: "B",
        explanation:
          "Harga rilis developer mencerminkan biaya lahan dan konstruksi terkini ditambah margin peluncuran, sementara harga pasar sekunder mencerminkan likuiditas aktual dan kondisi bangunan eksisting.",
      },
      {
        difficulty: "Senior",
        category: "Dinamika Primer vs Sekunder",
        question:
          "Pengembang di Jakarta masih menyimpan stok apartemen siap huni yang diluncurkan empat tahun lalu. Strategi komersial mana yang paling efektif menyerap stok tanpa merusak patokan harga proyek?",
        options: [
          {
            id: "A",
            text: "Menghentikan perawatan gedung agar biaya IPL turun",
          },
          {
            id: "B",
            text: "Menawarkan paket siap huni (fully furnished), memanfaatkan skema PPN DTP atau subsidi bunga KPR bank rekanan, serta membidik segmen korporasi/sewa-beli melalui kampanye portal terverifikasi",
          },
          {
            id: "C",
            text: "Menaikkan harga katalog dua kali lipat dan menghapus komisi agen",
          },
          {
            id: "D",
            text: "Mengubah unit apartemen hunian menjadi pabrik manufaktur berat tanpa izin",
          },
        ],
        correctOptionId: "B",
        explanation:
          "Insentif berbasis nilai tambah (interior siap pakai, subsidi biaya akad/KPR) menjaga persepsi nilai aset bagi pembeli lama sekaligus menurunkan biaya masuk riil bagi pembeli baru.",
      },
      {
        difficulty: "Junior",
        category: "Imbal Hasil Sewa & Permintaan",
        question:
          "Dalam investasi properti Jakarta, bagaimana cara menghitung imbal hasil sewa kotor (gross rental yield) tahunan?",
        options: [
          {
            id: "A",
            text: "(Harga sewa 1 bulan / Harga beli properti) x 100%",
          },
          {
            id: "B",
            text: "(Total pendapatan sewa bruto 1 tahun / Harga perolehan properti) x 100%",
          },
          {
            id: "C",
            text: "(Nilai PBB tahunan / NJOP) x 100%",
          },
          {
            id: "D",
            text: "(Uang muka / Tenor KPR dalam bulan) x 100%",
          },
        ],
        correctOptionId: "B",
        explanation:
          "Gross rental yield membagi pendapatan sewa 12 bulan dengan harga perolehan aset. Untuk net yield yang akurat, investor juga harus mengurangkan biaya IPL, perawatan, kekosongan unit, dan PPh Final sewa.",
      },
      {
        difficulty: "Mid",
        category: "Imbal Hasil Sewa & Permintaan",
        question:
          "Saat membandingkan potensi arus kas sewa rumah tapak Jakarta Selatan dengan apartemen strata CBD, komponen biaya rutin apa yang paling wajib dihitung pada apartemen?",
        options: [
          {
            id: "A",
            text: "Tagihan bulanan IPL (Iuran Pengelolaan Lingkungan) dan sinking fund per meter persegi, yang tetap berjalan meski unit sedang kosong",
          },
          {
            id: "B",
            text: "Retribusi alih fungsi lahan pertanian bulanan",
          },
          {
            id: "C",
            text: "Royalti wajib 50% dari nilai sewa kepada pengembang seumur hidup",
          },
          {
            id: "D",
            text: "Biaya ukur ulang batas tanah mingguan dari kantor BPN",
          },
        ],
        correctOptionId: "A",
        explanation:
          "Biaya IPL dan sinking fund di apartemen bersifat tetap dan dihitung per meter persegi luas semi-gross, sehingga sangat memengaruhi net rental yield terutama saat terjadi kekosongan penyewa.",
      },
      {
        difficulty: "Senior",
        category: "Imbal Hasil Sewa & Permintaan",
        question:
          "Investor membandingkan dua aset Rp 3 miliar: Aset X menghasilkan gross yield 6,5% di koridor TOD dekat kampus dan perkantoran, sementara Aset Y menghasilkan 3,5% di kawasan mewah dengan pasokan berlebih. Apa analisis risiko-imbal hasil yang paling tepat?",
        options: [
          {
            id: "A",
            text: "Aset Y pasti lebih mudah dijual kembali hanya karena berlabel mewah",
          },
          {
            id: "B",
            text: "Aset X memberi bantalan arus kas lebih kuat terhadap biaya cicilan/perawatan serta likuiditas penyewa lebih dalam, sedangkan Aset Y sangat bergantung pada kenaikan harga modal spekulatif",
          },
          {
            id: "C",
            text: "Aset X dikenai tarif BPHTB lebih tinggi karena imbal hasilnya di atas 5%",
          },
          {
            id: "D",
            text: "Kawasan mewah tidak pernah mengalami kekosongan unit atau kenaikan IPL",
          },
        ],
        correctOptionId: "B",
        explanation:
          "Kedalaman basis penyewa di sekitar simpul transit dan pusat kerja menjaga arus kas serta daya jual kembali, sedangkan segmen mewah yang jenuh menanggung risiko modal tertahan bila apresiasi harga melambat.",
      },
      {
        difficulty: "Mid",
        category: "Sub-Pasar Jakarta & Tren TOD",
        question:
          "Profil pembeli mana yang paling mendominasi pencarian hunian di rentang harga Rp 1 miliar–Rp 2,5 miliar pada kawasan Jakarta dan Jabodetabek?",
        options: [
          {
            id: "A",
            text: "End-user keluarga muda serta pasangan pekerja milenial dan Gen Z yang menyeimbangkan keterjangkauan cicilan dengan akses komuter",
          },
          {
            id: "B",
            text: "Dana kekayaan negara asing yang membeli kamar satuan di pinggiran kota",
          },
          {
            id: "C",
            text: "Wisatawan mancanegara tanpa izin tinggal",
          },
          {
            id: "D",
            text: "Operator pelabuhan yang mencari depo kontainer berat",
          },
        ],
        correctOptionId: "A",
        explanation:
          "Rentang Rp 1 miliar–Rp 2,5 miliar merupakan segmen tulang punggung pasar end-user urban yang mencari keseimbangan antara cicilan KPR, akses KRL/LRT/tol, dan fasilitas keluarga.",
      },
      {
        difficulty: "Senior",
        category: "Dinamika Primer vs Sekunder",
        question:
          "Di kawasan premium Jakarta Selatan (misalnya Kemang, Pondok Indah, Senopati), mengapa penilaian properti sekunder sering lebih menekankan harga tanah per m² dibanding nilai bangunan lama?",
        options: [
          {
            id: "A",
            text: "Karena keterbatasan pasokan lahan inti membuat tanah bersifat nyaris tak tergantikan, sehingga bangunan tua dinilai terutama dari dimensi kavling, lebar muka, zonasi (KDB/KLB), dan akses jalan",
          },
          {
            id: "B",
            text: "Karena bangunan di Jakarta Selatan tidak pernah mengalami penyusutan fisik",
          },
          {
            id: "C",
            text: "Karena PBB dihitung semata-mata dari nilai perabotan dalam rumah",
          },
          {
            id: "D",
            text: "Karena rumah di Jakarta Selatan bebas dari kewajiban AJB",
          },
        ],
        correctOptionId: "A",
        explanation:
          "Di sub-pasar primer yang lahannya terbatas, nilai jangka panjang bertumpu pada kelangkaan lokasi dan potensi bangun ulang sesuai aturan tata ruang setempat.",
      },
      {
        difficulty: "Junior",
        category: "Makroekonomi & Insentif KPR",
        question:
          "Apa sinyal praktis bagi konsultan properti ketika Indeks Harga di portal seperti Rumah123 naik sejalan dengan pertumbuhan minat pencari di suatu distrik?",
        options: [
          {
            id: "A",
            text: "Harga penawaran mulai menguat sehingga agen perlu membekali pembeli dengan data komparatif dan simulasi KPR agar keputusan beli tetap terukur",
          },
          {
            id: "B",
            text: "Bahwa seluruh transaksi properti di Indonesia telah berhenti total",
          },
          {
            id: "C",
            text: "Bahwa masa berlaku semua SHM telah habis secara nasional",
          },
          {
            id: "D",
            text: "Bahwa agen sebaiknya menyembunyikan harga dari semua iklan",
          },
        ],
        correctOptionId: "A",
        explanation:
          "Membaca indeks harga bersamaan dengan indikator permintaan membantu konsultan membedakan kenaikan harga yang ditopang serapan nyata dari sekadar ekspektasi penjual.",
      },
    ],
  },

  kpr_legal: {
    title: "KPR & Legalitas Properti: SHM, HGB, AJB, BPHTB",
    description:
      "Menguji penguasaan teknis sertifikat tanah Indonesia (SHM, HGB, SHMSRS), akta transaksi (PPJB, AJB), perhitungan pajak (BPHTB, PPh Final), dan analisis KPR.",
    questions: [
      {
        difficulty: "Junior",
        category: "Sertifikat Tanah (SHM & HGB)",
        question:
          "Jenis hak atas tanah manakah di Indonesia yang merupakan hak kepemilikan terkuat, terpenuh, turun-temurun, dan hanya dapat dimiliki oleh Warga Negara Indonesia (WNI) perseorangan?",
        options: [
          {
            id: "A",
            text: "SHGB (Sertifikat Hak Guna Bangunan)",
          },
          {
            id: "B",
            text: "SHM (Sertifikat Hak Milik)",
          },
          {
            id: "C",
            text: "Hak Pakai atas tanah sewa jangka pendek",
          },
          {
            id: "D",
            text: "PPJB (Perjanjian Pengikatan Jual Beli)",
          },
        ],
        correctOptionId: "B",
        explanation:
          "Menurut UUPA No. 5 Tahun 1960, Hak Milik (SHM) adalah hak terkuat dan terpenuh tanpa batas waktu bagi WNI perseorangan, sedangkan HGB memiliki jangka waktu tertentu yang dapat diperpanjang.",
      },
      {
        difficulty: "Junior",
        category: "Sertifikat Tanah (SHM & HGB)",
        question:
          "Mengapa banyak rumah baru di klaster developer pada awalnya berstatus SHGB (Sertifikat Hak Guna Bangunan) dan bukan langsung SHM?",
        options: [
          {
            id: "A",
            text: "Karena badan hukum berbentuk PT tidak dapat memiliki SHM; pembeli WNI perseorangan umumnya dapat mengajukan peningkatan HGB menjadi SHM setelah serah terima",
          },
          {
            id: "B",
            text: "Karena properti berstatus SHGB dilarang selamanya untuk diajukan KPR",
          },
          {
            id: "C",
            text: "Karena SHM hanya berlaku bagi gedung perkantoran bertingkat tinggi",
          },
          {
            id: "D",
            text: "Karena SHGB membebaskan pemilik rumah dari pembayaran PBB selamanya",
          },
        ],
        correctOptionId: "A",
        explanation:
          "Perusahaan pengembang (PT) hanya dapat memegang Hak Guna Bangunan. Setelah rumah tapak beralih ke pembeli WNI untuk hunian, status HGB dapat ditingkatkan menjadi SHM di kantor BPN setempat.",
      },
      {
        difficulty: "Mid",
        category: "Sertifikat Tanah (SHM & HGB)",
        question:
          "Saat membeli satu unit apartemen di Jakarta, dokumen sertifikat kepemilikan apa yang diterbitkan atas nama pemilik unit?",
        options: [
          {
            id: "A",
            text: "SHMSRS (Sertifikat Hak Milik atas Satuan Rumah Susun / Strata Title)",
          },
          {
            id: "B",
            text: "Girik atau Letter C desa",
          },
          {
            id: "C",
            text: "HGU (Hak Guna Usaha) perkebunan",
          },
          {
            id: "D",
            text: "Surat Izin Penunjukan Penggunaan Tanah (SIPPT) saja",
          },
        ],
        correctOptionId: "A",
        explanation:
          "SHMSRS membuktikan kepemilikan perseorangan atas unit satuan rumah susun sekaligus hak proporsional atas bagian bersama, benda bersama, dan tanah bersama.",
      },
      {
        difficulty: "Junior",
        category: "Akta Transaksi (PPJB & AJB)",
        question:
          "Apa perbedaan hukum paling mendasar antara PPJB dan AJB dalam transaksi jual beli properti di Indonesia?",
        options: [
          {
            id: "A",
            text: "PPJB adalah perjanjian pengikatan pendahuluan sebelum syarat pelunasan/pecah sertifikat rampung, sedangkan AJB (Akta Jual Beli) adalah akta otentik di hadapan PPAT yang mengalihkan hak milik secara sah",
          },
          {
            id: "B",
            text: "PPJB otomatis mengubah nama pemilik pada SHM di BPN tanpa peran PPAT",
          },
          {
            id: "C",
            text: "AJB bersifat sukarela dan hanya dipakai untuk sewa-menyewa di bawah 1 tahun",
          },
          {
            id: "D",
            text: "PPJB diterbitkan oleh bank komersial sedangkan AJB diterbitkan oleh kantor pajak",
          },
        ],
        correctOptionId: "A",
        explanation:
          "PPJB mengikat komitmen para pihak selama proses pembayaran atau pemecahan sertifikat berlangsung, sementara peralihan hak secara hukum (balik nama) wajib melalui penandatanganan AJB di hadapan PPAT.",
      },
      {
        difficulty: "Mid",
        category: "Akta Transaksi (PPJB & AJB)",
        question:
          "Mengapa PPAT wajib melakukan 'Pengecekan Sertifikat' di kantor pertanahan (BPN) sebelum penandatanganan AJB dan pencairan dana?",
        options: [
          {
            id: "A",
            text: "Untuk memastikan keaslian sertifikat, kesesuaian dengan buku tanah BPN, serta bebas dari blokir, sita pengadilan, atau sengketa",
          },
          {
            id: "B",
            text: "Untuk menaksir nilai perabotan yang berada di dalam rumah",
          },
          {
            id: "C",
            text: "Untuk menghitung anggaran iklan media sosial agen properti",
          },
          {
            id: "D",
            text: "Untuk mengubah SHM hunian menjadi HGU perkebunan secara otomatis",
          },
        ],
        correctOptionId: "A",
        explanation:
          "Pengecekan sertifikat memastikan status legal bersih (clear and clean) pada catatan resmi BPN sehingga pembeli terlindung dari risiko sertifikat ganda atau pemblokiran hukum.",
      },
      {
        difficulty: "Senior",
        category: "Akta Transaksi (PPJB & AJB)",
        question:
          "Sertifikat SHM milik penjual masih diagunkan di Bank A (terbebani Hak Tanggungan), dan pembeli akan melunasinya memakai KPR dari Bank B. Bagaimana mekanisme transaksi yang aman?",
        options: [
          {
            id: "A",
            text: "Melalui skema Take-Over / pelunasan terkoordinasi dengan surat Roya dari Bank A dan penandatanganan AJB + SKMHT/APHT serentak di hadapan PPAT rekanan bank",
          },
          {
            id: "B",
            text: "Meminta penjual mencetak salinan SHM baru tanpa sepengetahuan Bank A",
          },
          {
            id: "C",
            text: "Mentransfer seluruh harga rumah ke rekening pribadi penjual sebelum Bank A melepaskan agunan",
          },
          {
            id: "D",
            text: "Properti yang masih diagunkan tidak pernah boleh diperjualbelikan sampai 30 tahun",
          },
        ],
        correctOptionId: "A",
        explanation:
          "PPAT rekanan mengoordinasikan pelunasan sisa pokok ke Bank A, pengambilan sertifikat asli beserta surat Roya untuk pencoretan Hak Tanggungan lama, lalu mendaftarkan AJB dan pembebanan hak tanggungan Bank B.",
      },
      {
        difficulty: "Junior",
        category: "Pajak Properti (BPHTB & PPh)",
        question:
          "Dalam transaksi jual beli properti standar di Indonesia, pihak mana yang wajib menanggung BPHTB dan pihak mana yang menanggung PPh Final (2,5%)?",
        options: [
          {
            id: "A",
            text: "Pembeli menanggung BPHTB (bea perolehan hak), sedangkan penjual menanggung PPh Final pengalihan hak",
          },
          {
            id: "B",
            text: "Penjual menanggung BPHTB dan PPh Final sekaligus sementara pembeli bebas pajak",
          },
          {
            id: "C",
            text: "Agen properti wajib membayar BPHTB dari komisi penjualannya",
          },
          {
            id: "D",
            text: "PPAT membayarkan kedua pajak tersebut memakai anggaran pemda",
          },
        ],
        correctOptionId: "A",
        explanation:
          "Secara ketentuan perpajakan, BPHTB merupakan kewajiban pihak penerima hak (pembeli), sedangkan PPh Final 2,5% atas pengalihan hak tanah/bangunan menjadi kewajiban pihak penjual.",
      },
      {
        difficulty: "Mid",
        category: "Pajak Properti (BPHTB & PPh)",
        question:
          "Seorang pembeli membeli rumah seharga Rp 1.500.000.000 (lebih tinggi dari NJOP) di daerah dengan NPOPTKP Rp 80.000.000 dan tarif BPHTB 5%. Berapa BPHTB yang harus dibayar?",
        options: [
          {
            id: "A",
            text: "Rp 75.000.000",
          },
          {
            id: "B",
            text: "Rp 71.000.000",
          },
          {
            id: "C",
            text: "Rp 37.500.000",
          },
          {
            id: "D",
            text: "Rp 80.000.000",
          },
        ],
        correctOptionId: "B",
        explanation:
          "Rumus BPHTB adalah 5% x (NPOP - NPOPTKP). Dari Rp 1.500.000.000 dikurangi Rp 80.000.000 diperoleh Rp 1.420.000.000; 5% dari nilai tersebut adalah Rp 71.000.000.",
      },
      {
        difficulty: "Senior",
        category: "Pajak Properti (BPHTB & PPh)",
        question:
          "Mengapa menyarankan penjual dan pembeli mencantumkan nilai AJB jauh di bawah harga transaksi sebenarnya menimbulkan risiko hukum dan keuangan serius?",
        options: [
          {
            id: "A",
            text: "Berpotensi melanggar ketentuan pajak (kurang bayar BPHTB/PPh), memicu koreksi/denda saat validasi Bapenda/DJP, serta melemahkan bukti nilai transaksi sah jika terjadi sengketa",
          },
          {
            id: "B",
            text: "Karena BPN otomatis menggandakan luas tanah bila harga AJB lebih rendah",
          },
          {
            id: "C",
            text: "Karena harga lebih rendah memendekkan tenor KPR menjadi 1 tahun",
          },
          {
            id: "D",
            text: "Hal itu membuat SHM otomatis turun status menjadi Girik",
          },
        ],
        correctOptionId: "A",
        explanation:
          "Validasi pajak daerah (Bapenda) dan DJP memeriksa kewajaran harga terhadap NJOP dan data pasar; rekayasa nilai akta berisiko penolakan validasi, sanksi pajak, dan kerugian pembuktian hukum.",
      },
      {
        difficulty: "Junior",
        category: "Pembiayaan KPR & Regulasi",
        question:
          "Dalam proses analisis pengajuan KPR, apa informasi utama yang diperiksa bank melalui sistem SLIK OJK?",
        options: [
          {
            id: "A",
            text: "Riwayat kredit calon debitur, beban cicilan aktif, dan status kolektibilitas pinjaman (Kol 1 hingga Kol 5)",
          },
          {
            id: "B",
            text: "Kesesuaian warna cat eksterior rumah dengan aturan RT",
          },
          {
            id: "C",
            text: "Jumlah pengikut akun media sosial milik developer",
          },
          {
            id: "D",
            text: "Jarak tempuh rumah menuju bandara internasional terdekat",
          },
        ],
        correctOptionId: "A",
        explanation:
          "SLIK OJK (dahulu BI Checking) merekam kedisiplinan pembayaran kartu kredit, KTA, KPR, maupun paylater. Tunggakan bermasalah (Kol 3–5) umumnya menghambat persetujuan KPR sebelum dilunasi dan diperbarui.",
      },
      {
        difficulty: "Mid",
        category: "Pembiayaan KPR & Regulasi",
        question:
          "Pembeli sepakat membeli rumah sekunder Rp 2,0 miliar dengan rencana DP 20%, tetapi hasil appraisal independen bank menilai rumah tersebut Rp 1,75 miliar. Apa dampaknya terhadap plafon KPR?",
        options: [
          {
            id: "A",
            text: "Bank umumnya menghitung plafon pinjaman dari nilai taksasi yang lebih rendah (Rp 1,75 miliar), sehingga pembeli harus menutup selisih tunai tambahan di luar DP awal",
          },
          {
            id: "B",
            text: "Penjual wajib mengembalikan seluruh PBB 10 tahun terakhir kepada pembeli",
          },
          {
            id: "C",
            text: "Bank otomatis menaikkan pinjaman menjadi Rp 2,5 miliar sebagai kompensasi",
          },
          {
            id: "D",
            text: "Tarif BPHTB pembeli otomatis turun menjadi nol rupiah",
          },
        ],
        correctOptionId: "A",
        explanation:
          "Bank menilai agunan berdasarkan hasil appraisal objektif, bukan sekadar harga kesepakatan. Jika appraisal lebih rendah dari harga transaksi, pembeli perlu menambah dana sendiri atau menegosiasikan ulang harga.",
      },
      {
        difficulty: "Senior",
        category: "Pembiayaan KPR & Regulasi",
        question:
          "Risiko praktis apa yang wajib dijelaskan agen kepada nasabah yang memilih KPR 'bunga promo fixed rendah 2 tahun pertama'?",
        options: [
          {
            id: "A",
            text: "Setelah masa fixed berakhir, cicilan beralih ke suku bunga floating mengikuti pasar yang dapat menaikkan angsuran bulanan secara signifikan, serta adanya potensi penalti pelunasan dipercepat",
          },
          {
            id: "B",
            text: "Sertifikat SHM otomatis menjadi milik bank setelah tahun kedua meski cicilan lancar",
          },
          {
            id: "C",
            text: "Nasabah KPR fixed dilarang menempati rumah selama masa kredit",
          },
          {
            id: "D",
            text: "Setelah tahun kedua pembeli wajib membayar BPHTB ulang",
          },
        ],
        correctOptionId: "A",
        explanation:
          "Lonjakan cicilan saat transisi dari bunga promo fixed ke bunga floating merupakan risiko utama nasabah KPR. Menguji rasio cicilan terhadap pendapatan dengan asumsi bunga floating membantu menjaga kesehatan keuangan pembeli.",
      },
      {
        difficulty: "Mid",
        category: "Pembiayaan KPR & Regulasi",
        question:
          "Di Indonesia, apa perbedaan prinsipil antara KPR Syariah (seperti akad Murabahah atau Musyarakah Mutanaqisah) dengan KPR konvensional?",
        options: [
          {
            id: "A",
            text: "KPR Syariah tidak menerapkan bunga mengambang, melainkan akad jual-beli dengan margin tetap yang disepakati di awal (Murabahah) atau skema kepemilikan bertahap/sewa (MMQ)",
          },
          {
            id: "B",
            text: "KPR Syariah tidak memerlukan uang muka, bukti penghasilan, maupun jaminan sertifikat",
          },
          {
            id: "C",
            text: "KPR Syariah hanya boleh digunakan untuk gudang komersial di luar Pulau Jawa",
          },
          {
            id: "D",
            text: "KPR Syariah mengalihkan kepemilikan tanah tanpa AJB dan PPAT",
          },
        ],
        correctOptionId: "A",
        explanation:
          "Pembiayaan syariah menghindari sistem bunga melalui akad berlandaskan transaksi riil yang memberi kepastian skema margin/cicilan, tetap disertai verifikasi penghasilan, appraisal, dan pengikatan agunan sah.",
      },
      {
        difficulty: "Senior",
        category: "Akta Transaksi (PPJB & AJB)",
        question:
          "Penjual rumah sekunder berstatus menikah tanpa perjanjian pisah harta, dan properti dibeli selama masa pernikahan meski hanya tercantum atas nama satu pasangan di SHM. Persetujuan siapa yang wajib hadir saat AJB?",
        options: [
          {
            id: "A",
            text: "Kedua pasangan (persetujuan suami dan istri), karena aset yang diperoleh selama perkawinan tanpa perjanjian pra-nikah termasuk harta bersama",
          },
          {
            id: "B",
            text: "Hanya pasangan yang namanya tercetak pada sampul SHM",
          },
          {
            id: "C",
            text: "Cukup agen properti dan ketua RT setempat",
          },
          {
            id: "D",
            text: "Tidak perlu persetujuan pasangan jika harga jual di bawah Rp 5 miliar",
          },
        ],
        correctOptionId: "A",
        explanation:
          "Dalam hukum perkawinan dan praktik pertanahan Indonesia, pengalihan harta bersama memerlukan persetujuan tertulis pasangan sah di hadapan PPAT agar AJB tidak cacat hukum.",
      },
      {
        difficulty: "Junior",
        category: "Pajak Properti (BPHTB & PPh)",
        question:
          "Selain uang muka (DP) dan BPHTB, komponen biaya penutupan transaksi apa yang perlu disiapkan pembeli KPR pemula?",
        options: [
          {
            id: "A",
            text: "Biaya provisi & administrasi bank, biaya appraisal, asuransi jiwa & kebakaran, serta biaya PPAT/notaris (AJB, balik nama, dan APHT)",
          },
          {
            id: "B",
            text: "Hanya PPh Final penjual dan dividen tahunan pemegang saham developer",
          },
          {
            id: "C",
            text: "Tidak ada biaya tambahan apa pun setelah tanda jadi dibayar",
          },
          {
            id: "D",
            text: "Pungutan barang mewah kota sebesar 20% untuk semua rumah tinggal",
          },
        ],
        correctOptionId: "A",
        explanation:
          "Pembeli KPR kerap lupa menganggarkan biaya akad di luar DP—yang mencakup provisi/admin bank, taksasi appraisal, premi asuransi kredit/properti, BPHTB, dan jasa akta PPAT.",
      },
    ],
  },
};
