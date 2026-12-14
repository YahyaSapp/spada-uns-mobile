/* ==========================================================================
   SPADA UNS Mobile — Data Real Mata Kuliah Semester 5 Informatika UNS
   ========================================================================== */

window.SPADA_DATA = {
  student: {
    initials: "YS",
    firstName: "Yahya",
    name: "Yahya Saputra",
    nim: "L0123089",
    prodi: "S1 Informatika UNS",
    shortProdi: "Informatika UNS",
    faculty: "FATISDA",
    email: "myahyasaputra444@student.uns.ac.id",
    semester: "Semester 5",
    academicYear: "Tahun akademik 2026/2027"
  },

  // Hierarki filter resmi UNS untuk S04 · Cari kelas di UNS
  unsHierarchy: {
    faculties: [
      {
        id: "FATISDA",
        label: "FATISDA",
        fullName: "Fakultas Teknologi Informasi & Sains Data",
        available: true,
        prodis: [
          { id: "S1 Informatika", label: "S1 Informatika", available: true },
          { id: "S1 Sains Data", label: "S1 Sains Data", available: false }
        ]
      },
      {
        id: "FMIPA",
        label: "FMIPA",
        fullName: "Fakultas Matematika & IPA",
        available: false,
        prodis: [
          { id: "S1 Matematika", label: "S1 Matematika", available: false },
          { id: "S1 Statistika", label: "S1 Statistika", available: false }
        ]
      },
      {
        id: "FT",
        label: "FT",
        fullName: "Fakultas Teknik",
        available: false,
        prodis: [
          { id: "S1 Teknik Elektro", label: "S1 Teknik Elektro", available: false },
          { id: "S1 Teknik Industri", label: "S1 Teknik Industri", available: false }
        ]
      },
      {
        id: "FEB",
        label: "FEB",
        fullName: "Fakultas Ekonomi & Bisnis",
        available: false,
        prodis: [
          { id: "S1 Manajemen", label: "S1 Manajemen", available: false }
        ]
      }
    ],
    semesters: [1, 2, 3, 4, 5, 6, 7, 8]
  },

  // Seluruh 8 mata kuliah Semester 5 Informatika UNS (sesuai daftar SPADA riil)
  // Hanya Interaksi Manusia & Komputer (Kelas A) yang aktif penuh di prototipe ini
  courses: [
    {
      id: "imk-a",
      code: "TIF305",
      kelas: "Kelas A",
      title: "Interaksi Manusia & Komputer",
      lecturer: "Rini Anggrainingsih",
      faculty: "FATISDA",
      prodi: "S1 Informatika",
      semesterNum: 5,
      featured: true,
      prototypeFullAccess: true,
      accessType: "enrolled",
      enrollmentKey: null,
      activeTopic: "Pertemuan 3 · From User Needs to Design",
      totalMaterials: 5,
      meetings: [
        {
          id: "m1",
          num: "01",
          title: "Pengenalan Human-Computer Interaction (HCI)",
          completedByDefault: false,
          expandedByDefault: true,
          materials: [
            {
              id: "imk-m1-video",
              type: "Video",
              isT2Target: true,
              title: "Pengenalan Human-Computer Interaction (HCI)",
              fileName: "01. Pengenalan Human-Computer Interaction (HCI).mp4",
              videoUrl: "assets/materi/01-pengenalan-hci.mp4",
              meta: "Video MP4 · 16.4 MB",
              durationSeconds: 0,
              durationLabel: "MP4",
              meetingLabel: "Pertemuan 1",
              courseLabel: "Interaksi Manusia & Komputer",
              lecturer: "Rini Anggrainingsih",
              description: "Video kuliah pengenalan Human-Computer Interaction (HCI): mengapa desain berpusat pada pengguna penting dan bagaimana ruang lingkup IMK pada aplikasi modern.",
              chapters: [
                { time: 0, label: "00:00", title: "Pengenalan HCI & tujuan pembelajaran" },
                { time: 60, label: "01:00", title: "Mengapa usability penting bagi pengguna" },
                { time: 120, label: "02:00", title: "Ruang lingkup interaksi manusia & sistem" }
              ]
            },
            {
              id: "imk-m1-pdf",
              type: "PDF",
              singlePage: true,
              title: "Silabus & Rencana Pembelajaran IMK",
              fileName: "RPS_IMK_Semester5_UNS.pdf",
              meta: "PDF · Ringkasan RPS",
              size: "820 KB",
              meetingLabel: "Pertemuan 1",
              courseLabel: "Interaksi Manusia & Komputer",
              lecturer: "Rini Anggrainingsih",
              paragraphs: [
                "Mata kuliah Interaksi Manusia & Komputer (TIF305 — Kelas A, pengampu Rini Anggrainingsih) membekali mahasiswa S1 Informatika UNS Semester 5 dengan kemampuan meriset kebutuhan pengguna, menyusun arsitektur informasi, membangun prototipe antarmuka mobile, dan mengevaluasi kegunaannya melalui pengujian langsung.",
                "Komponen penilaian terdiri atas tugas proyek riset dan audit usability (35%), kuis dan partisipasi perkuliahan (25%), serta proyek akhir perancangan ulang antarmuka aplikasi mobile berbasis data wawancara mahasiswa (40%).",
                "Rangkaian materi disusun berurutan dari Pengenalan HCI (Pertemuan 1), Memahami Pengguna (Pertemuan 2), From User Needs to Design (Pertemuan 3), hingga HCI Design Process (Pertemuan 4)."
              ]
            }
          ]
        },
        {
          id: "m2",
          num: "02",
          title: "Memahami pengguna",
          completedByDefault: false,
          materials: [
            {
              id: "imk-m2-pdf",
              type: "PDF",
              singlePage: true,
              title: "Panduan Wawancara & Pemetaan Kebutuhan",
              fileName: "Panduan_Riset_Pengguna_IMK.pdf",
              meta: "PDF · Ringkasan Panduan",
              size: "1.1 MB",
              meetingLabel: "Pertemuan 2",
              courseLabel: "Interaksi Manusia & Komputer",
              lecturer: "Rini Anggrainingsih",
              paragraphs: [
                "Wawancara kontekstual dilakukan dengan meminta mahasiswa menunjukkan langsung cara mereka membuka materi, mencari kelas, mengunggah laporan tugas, dan mengerjakan kuis melalui browser ponsel. Pengamatan langsung jauh lebih akurat dibandingkan sekadar menanyakan pendapat umum karena memperlihatkan titik ragu dan kesalahan klik yang nyata.",
                "Setiap hambatan dicatat bersama konteksnya: misalnya kesulitan membedakan kelas yang sudah diikuti dengan kelas yang memerlukan enrollment key, keraguan saat mengunggah berkas tanpa progres yang jelas, hingga ketidaknyamanan membaca soal studi kasus panjang di layar kecil.",
                "Temuan lapangan kemudian dirangkum menjadi lima kelompok kebutuhan desain (K01–K05) yang langsung dipetakan menjadi empat skenario uji utama (T1–T4) pada prototipe SPADA UNS Mobile."
              ]
            }
          ]
        },
        {
          id: "m3",
          num: "03",
          title: "From User Needs to Design",
          completedByDefault: false,
          expandedByDefault: true,
          materials: [
            {
              id: "imk-m3-ppt",
              type: "PPT",
              isT1Target: true,
              title: "From User Needs to Design",
              fileName: "3_From User needs to Design-ra.pptx",
              pdfUrl: "assets/materi/03-from-user-needs-to-design.pdf",
              downloadUrl: "assets/materi/03-from-user-needs-to-design.pptx",
              pageCount: 68,
              meta: "PPT · 68 slide",
              size: "1.2 MB",
              meetingLabel: "Pertemuan 3",
              courseLabel: "Interaksi Manusia & Komputer",
              lecturer: "Rini Anggrainingsih"
            }
          ]
        },
        {
          id: "m4",
          num: "04",
          title: "HCI Design Process",
          completedByDefault: false,
          materials: [
            {
              id: "imk-m4-pdf",
              type: "PDF",
              title: "HCI Design Process (Combined & Redesigned)",
              fileName: "4_HCI_Design_Process_Combined_Redesigned-ra.pdf",
              pdfUrl: "assets/materi/04-hci-design-process.pdf",
              downloadUrl: "assets/materi/04-hci-design-process.pdf",
              pageCount: 59,
              meta: "PDF · 59 halaman",
              size: "3.7 MB",
              meetingLabel: "Pertemuan 4",
              courseLabel: "Interaksi Manusia & Komputer",
              lecturer: "Rini Anggrainingsih"
            }
          ]
        }
      ]
    },
    {
      id: "etika-c",
      code: "TIF302",
      kelas: "Kelas C",
      title: "Etika Profesi",
      lecturer: "Haryono Setiadi",
      faculty: "FATISDA",
      prodi: "S1 Informatika",
      semesterNum: 5,
      featured: false,
      prototypeFullAccess: false,
      accessType: "key",
      enrollmentKey: "EP-2026",
      totalMaterials: 6,
      meetings: []
    },
    {
      id: "pcd-c",
      code: "TIF304",
      kelas: "Kelas C",
      title: "Pengolahan Citra Digital",
      lecturer: "Herdito Ibnu Dewangkoro",
      faculty: "FATISDA",
      prodi: "S1 Informatika",
      semesterNum: 5,
      featured: false,
      prototypeFullAccess: false,
      accessType: "key",
      enrollmentKey: "PCD-2026",
      totalMaterials: 8,
      meetings: []
    },
    {
      id: "sister-a",
      code: "TIF306",
      kelas: "Kelas A",
      title: "Sistem Terdistribusi",
      lecturer: "Wisnu Widiarto",
      faculty: "FATISDA",
      prodi: "S1 Informatika",
      semesterNum: 5,
      featured: false,
      prototypeFullAccess: false,
      accessType: "key",
      enrollmentKey: "ST-2026",
      totalMaterials: 6,
      meetings: []
    },
    {
      id: "ro-a",
      code: "TIF307",
      kelas: "Kelas A",
      title: "Riset Operasi",
      lecturer: "Bambang Harjito",
      faculty: "FATISDA",
      prodi: "S1 Informatika",
      semesterNum: 5,
      featured: false,
      prototypeFullAccess: false,
      accessType: "key",
      enrollmentKey: "RO-2026",
      totalMaterials: 6,
      meetings: []
    },
    {
      id: "tg-a",
      code: "TIF309",
      kelas: "Kelas A",
      title: "Teori Game",
      lecturer: "Nughthoh Arfawi Kurdhi",
      faculty: "FATISDA",
      prodi: "S1 Informatika",
      semesterNum: 5,
      featured: false,
      prototypeFullAccess: false,
      accessType: "key",
      enrollmentKey: "TG-2026",
      totalMaterials: 6,
      meetings: []
    },
    {
      id: "ml-a",
      code: "TIF311",
      kelas: "Kelas A",
      title: "Machine Learning",
      lecturer: "Shaifudin Zuhdi",
      faculty: "FATISDA",
      prodi: "S1 Informatika",
      semesterNum: 5,
      featured: false,
      prototypeFullAccess: false,
      accessType: "key",
      enrollmentKey: "ML-2026",
      totalMaterials: 8,
      meetings: []
    },
    {
      id: "dm-d",
      code: "TIF312",
      kelas: "Kelas D",
      title: "Data Mining",
      lecturer: "Wiranto",
      faculty: "FATISDA",
      prodi: "S1 Informatika",
      semesterNum: 5,
      featured: false,
      prototypeFullAccess: false,
      accessType: "key",
      enrollmentKey: "DM-2026",
      totalMaterials: 6,
      meetings: []
    },
    {
      id: "imk-b",
      code: "TIF305",
      kelas: "Kelas B",
      title: "Interaksi Manusia & Komputer",
      lecturer: "Rini Anggrainingsih",
      faculty: "FATISDA",
      prodi: "S1 Informatika",
      semesterNum: 5,
      featured: false,
      prototypeFullAccess: false,
      accessType: "restricted",
      enrollmentKey: "IMK-B-OK",
      restrictionNote: "Khusus mahasiswa kelas B. Minta izin atau enrollment key dari dosen pengampu (Rini Anggrainingsih).",
      totalMaterials: 6,
      meetings: []
    }
  ],

  tasks: [
    {
      id: "tugas-2",
      courseId: "imk-a",
      courseTag: "TIF305 · IMK Kelas A",
      title: "Tugas 2 — Audit Usability Aplikasi Mobile",
      deadline: "Besok, 23:59 WIB",
      deadlineUrgent: true,
      instruction: "Susun temuan evaluasi heuristik pada alur materi, tugas, dan kuis SPADA mobile dalam 1 berkas laporan PDF.",
      rules: {
        ext: ".pdf",
        maxFiles: 1,
        maxSizeMB: 20,
        summary: "Format .pdf · Maks. 1 berkas · Maks. 20 MB"
      },
      sampleValid: {
        name: "Audit_Usability_IMK_Kelompok9.pdf",
        sizeMB: 2.4
      },
      sampleInvalid: {
        name: "Lampiran_Video_Mentah.mp4",
        sizeMB: 34.0
      },
      defaultSubmitted: false
    },
    {
      id: "tugas-3",
      courseId: "imk-a",
      courseTag: "TIF305 · IMK Kelas A",
      title: "Tugas 3 — Pengumpulan Draft Artikel UAS",
      deadline: "Tenggat belum ditetapkan",
      deadlineUrgent: false,
      instruction: "Unggah draft awal artikel UAS IMK Kelompok 9 sesuai template jurnal kampus setelah tenggat diumumkan dosen.",
      rules: {
        ext: ".pdf",
        maxFiles: 1,
        maxSizeMB: 20,
        summary: "Format .pdf · Maks. 1 berkas · Maks. 20 MB"
      },
      sampleValid: {
        name: "Draft_Artikel_UAS_IMK_Kelompok9.pdf",
        sizeMB: 1.9
      },
      sampleInvalid: {
        name: "Rekaman_Presentasi_Besar.mp4",
        sizeMB: 28.5
      },
      defaultSubmitted: false
    },
    {
      id: "tugas-1",
      courseId: "imk-a",
      courseTag: "TIF305 · IMK Kelas A",
      title: "Tugas 1 — Laporan Wawancara Pengguna",
      deadline: "18 Nov 2026, 23:59 WIB",
      deadlineUrgent: false,
      instruction: "Rangkum hasil wawancara kebutuhan pengguna SPADA UNS Mobile bersama 5 mahasiswa.",
      rules: {
        ext: ".pdf",
        maxFiles: 1,
        maxSizeMB: 20,
        summary: "Format .pdf · Maks. 1 berkas · Maks. 20 MB"
      },
      defaultSubmitted: true,
      defaultReceipt: {
        fileName: "Laporan_Wawancara_Kelompok9.pdf",
        sizeText: "1.8 MB",
        submittedAt: "18 November 2026 · 14:18 WIB",
        graded: true,
        score: 92,
        gradeStatus: "Dinilai · 92"
      }
    }
  ],

  quiz: {
    id: "kuis-1",
    courseId: "imk-a",
    courseTag: "TIF305 · IMK Kelas A",
    title: "Kuis 1 — Dasar HCI, Kebutuhan Pengguna & Proses Desain",
    shortTitle: "Kuis 1 — Dasar HCI & Proses Desain",
    coverage: "Pertemuan 1–4 · Interaksi Manusia & Komputer",
    durationMinutes: 20,
    durationSeconds: 1200,
    questions: [
      {
        id: 1,
        type: "mcq",
        tag: "PENGENALAN HCI",
        shortTitle: "Tujuan utama HCI",
        prompt: "Apa fokus utama dari disiplin Interaksi Manusia dan Komputer (Human-Computer Interaction / HCI) dalam merancang aplikasi pembelajaran mobile?",
        options: [
          { key: "A", text: "Merancang sistem interaktif yang efektif, efisien, aman, dan nyaman digunakan sesuai kebutuhan manusia." },
          { key: "B", text: "Memaksimalkan jumlah fitur teknis di satu layar agar semua fungsi terlihat sekaligus." },
          { key: "C", text: "Menyamakan persis tata letak versi desktop ke layar ponsel tanpa penyesuaian." },
          { key: "D", text: "Mengutamakan efek animasi berat dibandingkan kecepatan menyelesaikan tugas." }
        ]
      },
      {
        id: 2,
        type: "mcq",
        tag: "STUDI KASUS",
        shortTitle: "Visibility of system status",
        heading: "Umpan balik saat mengunggah tugas",
        prompt: "Yahya mengunggah laporan audit dari ponsel saat jaringan kampus melambat. Setelah menekan Kirim, nama berkas masih terlihat dan tombol tetap aktif sehingga ia ragu apakah laporan sudah diterima. Ia mencoba mengirim ulang, lalu membuka halaman kelas untuk mencari bukti pengumpulan. Umpan balik apa yang paling tepat ditampilkan agar Yahya yakin berkas sedang diproses hingga benar-benar terkirim?",
        options: [
          { key: "A", text: "Membiarkan tombol kirim tetap aktif agar mahasiswa dapat menekan ulang." },
          { key: "B", text: "Menampilkan progres unggah, lalu kartu bukti pengumpulan beserta waktu kirim." },
          { key: "C", text: "Langsung menutup halaman ke Beranda tanpa pesan status tambahan." },
          { key: "D", text: "Meminta mahasiswa mengisi ulang metadata penulis dan lisensi berkas." }
        ]
      },
      {
        id: 3,
        type: "mcq",
        tag: "USER NEEDS",
        shortTitle: "Kebutuhan pengguna vs fitur",
        prompt: "Dalam tahap 'From User Needs to Design', mengapa tim desain harus merumuskan kebutuhan pengguna (user needs) terlebih dahulu sebelum menentukan fitur antarmuka?",
        options: [
          { key: "A", text: "Agar solusi desain benar-benar menjawab masalah nyata pengguna, bukan sekadar asumsi pengembang." },
          { key: "B", text: "Agar tim dapat langsung melewati tahap prototyping dan pengujian." },
          { key: "C", text: "Karena kebutuhan pengguna tidak pernah berubah sepanjang proses desain." },
          { key: "D", text: "Untuk mengurangi jumlah layar menjadi satu halaman saja." }
        ]
      },
      {
        id: 4,
        type: "mcq",
        tag: "NAVIGASI MOBILE",
        shortTitle: "Area sentuh navigasi mobile",
        prompt: "Berapa ukuran minimal area sentuh (touch target) yang direkomendasikan agar tombol dan pilihan jawaban kuis nyaman diketuk di layar ponsel?",
        options: [
          { key: "A", text: "Minimal 20 × 20 px agar muat lebih banyak tombol dalam satu baris." },
          { key: "B", text: "Minimal 28 × 28 px khusus untuk ikon navigasi bawah saja." },
          { key: "C", text: "Minimal 44 × 44 px dengan jarak antar-elemen yang cukup lega." },
          { key: "D", text: "Tidak ada batasan khusus selama teks tombol masih terbaca." }
        ]
      },
      {
        id: 5,
        type: "mcq",
        tag: "HEURISTIK NIELSEN",
        shortTitle: "Pencegahan & pemulihan error",
        prompt: "Menampilkan aturan 'Format .pdf · Maks. 20 MB' sebelum pengguna memilih berkas, lalu memberi pesan spesifik dan tombol 'Ganti berkas' saat file ditolak merupakan penerapan heuristik apa?",
        options: [
          { key: "A", text: "Error Prevention serta Help Users Recognize, Diagnose, and Recover from Errors." },
          { key: "B", text: "Aesthetic and Minimalist Design semata." },
          { key: "C", text: "Flexibility and Efficiency of Use untuk pengguna ahli saja." },
          { key: "D", text: "Consistency and Standards untuk warna tombol saja." }
        ]
      },
      {
        id: 6,
        type: "mcq",
        tag: "BENAR / SALAH",
        shortTitle: "Status proses vs bukti diterima",
        prompt: "Pernyataan: Indikator progress bar saat mengunggah berkas dan kartu Bukti Pengumpulan setelah terkirim memiliki peran yang berbeda, sehingga keduanya penting ditampilkan secara berurutan.",
        options: [
          { key: "Benar", text: "Benar — progress bar menunjukkan proses berjalan, sedangkan bukti pengumpulan memastikan berkas sudah diterima sistem." },
          { key: "Salah", text: "Salah — cukup tampilkan salah satunya agar layar tidak perlu diperbarui lagi." }
        ]
      },
      {
        id: 7,
        type: "mcq",
        tag: "DESIGN PROCESS",
        shortTitle: "Sifat iteratif HCI Design Process",
        prompt: "Dalam HCI Design Process, mengapa tahapan perancangan dan evaluasi bersifat iteratif (berulang)?",
        options: [
          { key: "A", text: "Karena temuan dari pengujian pengguna pada prototipe V1 menjadi dasar perbaikan terukur pada iterasi berikutnya (V2)." },
          { key: "B", text: "Karena desainer tidak perlu melakukan riset pengguna di awal." },
          { key: "C", text: "Agar setiap perubahan warna selalu memerlukan perombakan seluruh aplikasi." },
          { key: "D", text: "Karena evaluasi usability hanya boleh dilakukan setelah aplikasi dirilis final." }
        ]
      },
      {
        id: 8,
        type: "mcq",
        tag: "EVALUASI USABILITY",
        shortTitle: "Evaluasi formatif prototipe",
        prompt: "Apa tujuan utama melakukan evaluasi formatif (seperti uji tugas T1–T4 + kuesioner UEQ dengan ~5 mahasiswa) pada Prototipe V1?",
        options: [
          { key: "A", text: "Mengidentifikasi hambatan kegunaan paling kritis sejak dini agar dapat diprioritaskan perbaikannya." },
          { key: "B", text: "Membuktikan secara mutlak bahwa prototipe meningkatkan nilai ujian seluruh kampus." },
          { key: "C", text: "Menggantikan kebutuhan dokumentasi proses desain." },
          { key: "D", text: "Mengukur kecepatan server backend dalam melayani ribuan pengguna bersamaan." }
        ]
      },
      {
        id: 9,
        type: "essay",
        tag: "SOAL ESAI 1",
        shortTitle: "Dari riset ke keputusan desain",
        prompt: "Jelaskan secara singkat bagaimana satu temuan wawancara pengguna (misalnya kesulitan mencari kelas atau mengunggah tugas di SPADA web) diterjemahkan menjadi keputusan desain pada SPADA UNS Mobile.",
        placeholder: "Tulis analisismu di sini..."
      },
      {
        id: 10,
        type: "essay",
        tag: "SOAL ESAI 2",
        shortTitle: "Refleksi perbaikan SPADA mobile",
        prompt: "Menurutmu, perbaikan antarmuka apa yang paling berdampak bagi kenyamanan mahasiswa saat mengakses materi dan mengerjakan kuis di ponsel?",
        placeholder: "Tulis refleksi singkatmu di sini..."
      }
    ]
  },

  // V2 (P1 · CO6): Materi terbuka lintas mata kuliah Semester 5 S1 Informatika UNS
  openMaterials: [
    {
      id: "open-ml-pdf",
      courseId: "ml-a",
      courseTitle: "Machine Learning",
      courseLabel: "Machine Learning · Materi Terbuka",
      courseLecturer: "Shaifudin Zuhdi",
      courseKelas: "Kelas A",
      isOpenResource: true,
      type: "PDF",
      title: "Pengantar Supervised Learning & Evaluasi Model",
      meetingLabel: "Pertemuan 2 · Terbuka",
      meta: "PDF · Materi Terbuka · 12 halaman",
      size: "1.6 MB",
      fileName: "ML_02_Supervised_Learning_Terbuka.pdf",
      summary: "Ringkasan materi terbuka Machine Learning mencakup pemisahan data latih dan uji, metrik akurasi, presisi, recall, serta F1-score pada klasifikasi.",
      contentParagraphs: [
        "Materi terbuka ini disediakan lintas kelas untuk membantu mahasiswa Semester 5 S1 Informatika UNS memahami dasar pemodelan supervised learning sebelum mengikuti praktikum.",
        "Pembahasan mencakup perbedaan regresi dan klasifikasi, pencegahan overfitting melalui validasi silang (k-fold cross-validation), serta interpretasi confusion matrix untuk dataset tidak seimbang.",
        "Mahasiswa yang belum terdaftar di kelas Machine Learning tetap dapat membaca ringkasan ini sebagai referensi silang dari tab Cari Materi."
      ]
    },
    {
      id: "open-sister-ppt",
      courseId: "sister-a",
      courseTitle: "Sistem Terdistribusi",
      courseLabel: "Sistem Terdistribusi · Materi Terbuka",
      courseLecturer: "Winarno",
      courseKelas: "Kelas A",
      isOpenResource: true,
      type: "PPT",
      title: "Arsitektur Client-Server, RPC & Konsistensi Data",
      meetingLabel: "Pertemuan 3 · Terbuka",
      meta: "PPT · Materi Terbuka · 18 slide",
      size: "2.1 MB",
      fileName: "SISTER_03_Arsitektur_Terbuka.pptx",
      summary: "Materi referensi terbuka tentang komunikasi antar-proses, Remote Procedure Call (RPC), replikasi, dan trade-off teorema CAP pada sistem terdistribusi.",
      contentParagraphs: [
        "Slide terbuka ini merangkum arsitektur layanan terdistribusi modern mulai dari model request-response, message queue, hingga layanan mikro.",
        "Topik inti meliputi penanganan latensi jaringan, toleransi kegagalan (fault tolerance), serta keseimbangan antara konsistensi dan ketersediaan (CAP theorem).",
        "Dapat diakses langsung lintas kelas melalui tab Cari Materi tanpa harus menunggu pendaftaran kelas selesai."
      ]
    },
    {
      id: "open-pcd-pdf",
      courseId: "pcd-a",
      courseTitle: "Pengolahan Citra Digital",
      courseLabel: "Pengolahan Citra Digital · Materi Terbuka",
      courseLecturer: "Heri Prasetyo",
      courseKelas: "Kelas A",
      isOpenResource: true,
      type: "PDF",
      title: "Operasi Piksel, Histogram & Peningkatan Kontras",
      meetingLabel: "Pertemuan 2 · Terbuka",
      meta: "PDF · Materi Terbuka · 14 halaman",
      size: "1.9 MB",
      fileName: "PCD_02_Histogram_Kontras_Terbuka.pdf",
      summary: "Catatan terbuka Pengolahan Citra Digital mengenai representasi citra grayscale/RGB, perataan histogram (histogram equalization), dan filter spasial dasar.",
      contentParagraphs: [
        "Materi terbuka ini menjelaskan transformasi intensitas piksel seperti negatif citra, peregangan kontras, dan koreksi gamma untuk memperbaiki kualitas visual gambar.",
        "Disertakan pula contoh perbandingan histogram sebelum dan sesudah perataan histogram agar mahasiswa dapat menganalisis sebaran tingkat keabuan secara cepat dari ponsel."
      ]
    }
  ],

  // V2 (P3 · HP1/HP3): Halaman Bantuan & FAQ untuk mahasiswa umum
  faqItems: [
    {
      q: "Bagaimana cara mencari kelas dan memasukkan enrollment key?",
      a: "Buka tab Kelas → ketuk Cari kelas di UNS. Gunakan tombol Filter cepat (FATISDA › S1 Informatika › Sem 5) atau pilih filter manual. Pada kartu kelas berlabel Memerlukan key, ketuk Gabung kelas lalu masukkan key dari dosen (tersedia tombol Isi key uji untuk mencoba langsung)."
    },
    {
      q: "Apa syarat unggah berkas tugas dan bagaimana cara membatalkannya?",
      a: "Tugas menerima berkas berformat .pdf dengan ukuran maksimal 20 MB. Setelah terkirim, bukti penerimaan berstempel waktu WIB tersimpan otomatis. Selama belum dinilai dosen, ketuk Batalkan pengumpulan (Unsubmit) untuk mengganti berkas."
    },
    {
      q: "Bagaimana membaca PPT 68 slide, PDF 59 halaman, dan video di layar penuh?",
      a: "Di pembaca materi, ketuk tombol Layar penuh pada pojok kanan atas kartu slide/dokumen. Pada mode PPT, ketuk sisi kiri/kanan layar atau geser scrubber untuk berpindah slide. Pada pemutar video, ketuk pokok bahasan untuk langsung melompat ke menit tertentu."
    },
    {
      q: "Apakah jawaban dan waktu kuis tersimpan jika saya keluar sebentar?",
      a: "Ya. Jawaban pilihan ganda dan esai tersimpan otomatis (auto-save) di perangkat. Namun, penghitung waktu mundur 20 menit tetap berjalan di latar belakang, jadi pastikan kembali dan kirim jawaban sebelum waktu habis."
    },
    {
      q: "Bagaimana mengatur Mode Gelap atau Ukuran Teks Besar?",
      a: "Ketuk tombol profil YS · Akun di pojok kanan atas layar mana pun. Di bagian Preferensi tampilan, aktifkan Mode gelap untuk kenyamanan malam hari atau Ukuran teks besar agar soal dan materi lebih mudah dibaca."
    }
  ],

  evaluationFormUrl: "https://forms.gle/Hwj5pgipVbVQouN66"
};
