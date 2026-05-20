// 'use client';

// import React from 'react';
// import { motion } from 'framer-motion';
// import { Send } from 'lucide-react';
// import Link from "next/link";
// import { useRouter } from "next/navigation";
// import { useState, useEffect } from 'react';

// export default function MauLaporLanding() {
//   const router = useRouter();

//   const pink = '#e83e7e';
//   const green = '#4caf7e';
//   const lightPink = '#fff0f5';
//   const lightGreen = '#f0f9f5';

//   const handleReport = () => {
//     const token = localStorage.getItem("token");
//     const role = localStorage.getItem("role");

//     // Jika belum login
//     if (!token) {
//       router.push("/login");
//       return;
//     }

//     // Jika sudah login
//     if (role === "user") {
//       router.push("/dashboard");
//     } else if (role === "admin") {
//       router.push("/admin");
//     } else if (role === "super_admin") {
//       router.push("/super-admin");
//     } else {
//       router.push("/login");
//     }
//   };

// const [mounted, setMounted] = useState(false);

// useEffect(() => {
//   setMounted(true);
// }, []);

//   if (!mounted) return null;
  
//   return (
//     <div className="min-h-screen bg-gradient-to-br from-[#fff0f5] via-[#f8f4f9] to-[#f0e3e8] text-zinc-900 font-sans overflow-hidden">
//       {/* Navbar */}
//       <nav className="fixed top-0 w-full bg-white/90 backdrop-blur-md z-50 border-b border-zinc-100">
//         <div className="max-w-7xl mx-auto px-8 py-5 flex justify-between items-center">
//           <h1 className="text-3xl font-bold tracking-tighter" style={{ color: green }}>
//              MAU <span className="text-pink-500">LAPOR</span>
//           </h1>

//         <div className="flex items-center gap-4">
//   <Link href="/login">
//     <button className="px-7 py-2.5 rounded-full border border-zinc-300 hover:bg-zinc-50 transition font-medium">
//       Masuk
//     </button>
//   </Link>

//   <Link href="/register">
//     <button
//       className="px-7 py-2.5 rounded-full text-white font-semibold transition hover:scale-105"
//       style={{ background: `linear-gradient(to right, ${pink}, ${green})` }}
//     >
//       Daftar
//     </button>
//   </Link>
// </div>
//         </div>
//       </nav>

//       {/* Hero Section */}
//       <section className="pt-32 pb-28 px-6">
//         <div className="max-w-5xl mx-auto text-center">
//           <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur px-6 py-2.5 rounded-full border border-zinc-200 mb-10">
//             <span className="text-sm font-medium tracking-wide">PLATFORM PENGADUAN DIGITAL</span>
//           </div>

//           <motion.h1 
//             initial={{ opacity: 0, y: 40 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.8 }}
//             className="text-6xl md:text-7xl font-bold leading-[1.1] mb-6 tracking-tighter"
//           >
//             Depok <span style={{ color: pink }}>Lebih baik,</span><br />
//             Dimulai <span style={{ color: green }}>dari kamu</span>
//           </motion.h1>

//           <p className="text-xl md:text-2xl text-zinc-600 max-w-3xl mx-auto leading-relaxed">
//             Satu laporan bisa menggerakkan banyak hal. Mulai sekarang.
//           </p>

//           <div className="flex flex-wrap justify-center gap-5 mt-12">
//              <button
//       onClick={handleReport}
//       className="px-9 py-4 rounded-full text-white font-semibold text-lg flex items-center gap-3 hover:scale-105 transition shadow-lg"
//       style={{
//         background: `linear-gradient(to right, ${pink}, ${green})`,
//       }}
//     >
//       <Send className="w-5 h-5" />
//       Buat Laporan
//     </button>
            
            
//           </div>

//           {/* Stats */}
//           <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-10 text-center">
//             <div>
//               <p className="text-5xl font-bold" style={{ color: pink }}>2.4K+</p>
//               <p className="text-zinc-500 mt-1">Laporan Masuk</p>
//             </div>
//             <div>
//               <p className="text-5xl font-bold" style={{ color: green }}>89%</p>
//               <p className="text-zinc-500 mt-1">Tertangani</p>
//             </div>
//             <div>
//               <p className="text-5xl font-bold" style={{ color: pink }}>11</p>
//               <p className="text-zinc-500 mt-1">Kecamatan</p>
//             </div>
//             <div>
//               <p className="text-5xl font-bold" style={{ color: green }}>24/7</p>
//               <p className="text-zinc-500 mt-1">Siap Melayani</p>
//             </div>
//           </div>
//         </div>
//       </section>

//             {/* Section Apa itu Mau Lapor? */}
//       <section className="py-24 px-6 bg-gradient-to-br from-[#fad8eb] via-[#f0f9ff] to-[#d8f8e7]">
//         <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
//           {/* Left - Image */}
//           <div className="relative">
//             <img 
//               src="/lapor.png" 
//               alt="Tim Mau Lapor" 
//               className="rounded-3xl shadow-xl w-full"
//             />
//             {/* Pink Box */}
//             <div className="absolute -bottom-6 -right-6 bg-[#e83e7e] text-white p-6 rounded-3xl shadow-lg">
//               <p className="text-5xl font-bold">11</p>
//               <p className="text-lg -mt-1">Kecamatan</p>
//               <p className="text-sm opacity-90">Depok</p>
//             </div>
//           </div>

//           {/* Right - Content */}
//           <div>
//             <div className="inline-block bg-green-100 text-green-700 px-5 py-2 rounded-full text-sm font-medium mb-6">
//               TENTANG KAMI
//             </div>
            
//             <h2 className="text-5xl font-bold leading-tight mb-8">
//               Apa itu <span style={{ color: '#e83e7e' }}>Mau Lapor?</span>
//             </h2>

//             <div className="space-y-6 text-zinc-600 leading-relaxed text-lg">
//               <p>
//                 Mau Lapor adalah ruang digital di mana suara warga Kota Depok benar-benar didengar bukan diabaikan, bukan ditunda.
//               </p>
//               <p>
//                 Kami tahu rasanya lapor ke sana-sini tapi tidak ada yang berubah. Makanya kami buat platform ini: sederhana, cepat, dan langsung sampai ke tangan yang bertanggung jawab dalam hitungan menit, bukan minggu.
//               </p>
//               <p>
//                 Dibuat oleh warga, untuk warga. Karena perubahan kota dimulai dari keberanian kamu untuk bicara.
//               </p>
//             </div>

//             {/* Badges */}
//             <div className="flex flex-wrap gap-3 mt-10">
//               <div className="bg-green-100 text-green-700 px-5 py-2.5 rounded-full text-sm font-medium flex items-center gap-2">
//                 ✅ Terverifikasi Resmi
//               </div>
//               <div className="bg-pink-100 text-pink-700 px-5 py-2.5 rounded-full text-sm font-medium flex items-center gap-2">
//                 ⚡ Respons Cepat
//               </div>
             
//               <div className="bg-purple-100 text-purple-700 px-5 py-2.5 rounded-full text-sm font-medium flex items-center gap-2">
//                 🔒 Aman & Rahasia
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>
//       {/* Section Manfaat & Fitur - Card Hijau Transparan */}
//       <section className="py-24 px-6 bg-gradient-to-br from-[#fbdce6] via-white to-[#e3f5ed]">
//         <div className="max-w-6xl mx-auto">
//           <div className="text-center mb-16">
//             <div className="inline-block bg-green-100 text-green-700 px-5 py-2 rounded-full text-sm font-medium mb-4">
//               MANFAAT & FITUR
//             </div>
//             <h2 className="text-5xl font-bold tracking-tight mb-4">
//               Kenapa Pilih <span style={{ color: '#e83e7e' }}>Mau Lapor?</span>
//             </h2>
//             <p className="text-xl text-zinc-600 max-w-2xl mx-auto">
//               Semua yang kamu butuhkan untuk menyampaikan laporan dengan percaya diri ada di sini.
//             </p>
//           </div>

//           <div className="grid md:grid-cols-3 gap-8 ">
//             {[
//               { icon: "💬", title: "Laporan Mudah", desc: "Buat laporan dengan menggunakan semua fitur yang ada lalu kirim, sangat lah mudah.", color: "pink" },
//               { icon: "📊", title: "Pantau Status ", desc: "Lihat perkembangan laporan kamu secara langsung. Dari diterima, diproses, hingga diselesaikan.", color: "green" },
//               { icon: "🛡️", title: "Identitas Terlindungi", desc: "Laporan dengan munggunakan email dengan password yang di jaga dengan aman.", color: "pink" },
//               { icon: "🗺️", title: "Berbasis Lokasi", desc: "Tandai lokasi dengan langsung klik di peta lokasi, atau ketik manual.", color: "green" },
//               { icon: "✨", title: "Penjelasan dan penilaian", desc: "Dapat pemberitahuan langsung saat ada update di laporan kamu melalui email atau WhatsApp.", color: "pink" },
//               { icon: "📊", title: "Dashboard Publik", desc: "Lihat semua laporan warga secara terbuka, dan juga bisa memberikan komentar pada laporan yang sudah terkirim.", color: "green" },
//             ].map((item, i) => (
//               <motion.div
//                 key={i}
//                 whileHover={{ 
//                   y: -15, 
//                   scale: 1.06,
//                   transition: { duration: 0.4, type: "spring", stiffness: 300 }
//                 }}
//                 className="group bg-pink/70 backdrop-blur-md border border-green-200 hover:border-green-300 rounded-3xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer"
//               >
//                 {/* Icon */}
//                 <div className={`w-16 h-16 rounded-2xl flex items-center justify-center text-4xl mb-6 transition-all group-hover:scale-125 group-hover:rotate-6 origin-top-left
//                   ${item.color === 'pink' ? 'bg-pink-100 text-pink-600' : 'bg-green-100 text-green-600'}`}>
//                   {item.icon}
//                 </div>

//                 {/* Title */}
//                 <h3 className="text-2xl font-semibold mb-4 transition-colors group-hover:text-green-700">
//                   {item.title}
//                 </h3>

//                 {/* Description */}
//                 <p className="text-zinc-600 leading-relaxed">
//                   {item.desc}
//                 </p>

//                 {/* Decorative hover line */}
//                 <div className="h-1 w-0 bg-gradient-to-r from-pink-500 to-green-500 mt-8 rounded-full group-hover:w-16 transition-all duration-500"></div>
//               </motion.div>
//             ))}
//           </div>
//         </div>
//       </section>

//             {/* Section Info Terkini / Pengumuman */}
//       <section className="py-24 px-6 bg-gradient-to-br from-[#fad8eb] via-[#f0f9ff] to-[#d8f8e7]">
//         <div className="max-w-6xl mx-auto">
//           <div className="text-center mb-16">
//             <div className="inline-block bg-green-100 text-green-700 px-5 py-2 rounded-full text-sm font-medium mb-4">
//               PENGUMUMAN & BERITA
//             </div>
//             <h2 className="text-5xl font-bold tracking-tight mb-4">
//               Info Terkini <span style={{ color: '#e83e7e' }}>Kota Depok</span>
//             </h2>
//             <p className="text-xl text-zinc-600 max-w-2xl mx-auto">
//               Update terbaru seputar penanganan laporan dan kegiatan pemerintah kota.
//             </p>
//           </div>

//           <div className="grid md:grid-cols-3 gap-8">
//             {/* Card 1 - Hijau */}
//             <motion.div 
//               whileHover={{ y: -10, scale: 1.03 }}
//               className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-green-100 group"
//             >
//               <div className="h-2 bg-gradient-to-r from-green-500 to-emerald-600"></div>
//               <div className="p-8">
//                 <div className="w-12 h-12 bg-green-100 rounded-2xl flex items-center justify-center text-3xl mb-6">
//                   🛣️
//                 </div>
//                 <span className="inline-block bg-green-100 text-green-700 text-xs font-medium px-4 py-1 rounded-full mb-4">PERSIAPAN</span>
//                 <h3 className="text-xl font-semibold mb-3 leading-tight">Hitung Mundur Porprov XV Jabar 2026 Resmi Dimulai</h3>
//                 <p className="text-zinc-600 text-sm leading-relaxed mb-6">
//                   Kota Depok siap menjadi tuan rumah Pekan Olahraga Provinsi Jawa Barat XV. Countdown diluncurkan di Depok Open Space, dengan sisa 193 hari menuju pelaksanaan.
//                 </p>
//                 <div className="text-xs text-zinc-500 flex justify-between">
//                   <span>26 Apr 2026 </span>
//                   <span>Diskominfo Depok</span>
//                 </div>
//               </div>
//             </motion.div>

//             {/* Card 2 - Orange */}
//             <motion.div 
//               whileHover={{ y: -10, scale: 1.03 }}
//               className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-orange-100 group"
//             >
//               <div className="h-2 bg-gradient-to-r from-orange-500 to-amber-600"></div>
//               <div className="p-8">
//                 <div className="w-12 h-12 bg-orange-100 rounded-2xl flex items-center justify-center text-3xl mb-6">
//                   🔧
//                 </div>
//                 <span className="inline-block bg-amber-100 text-amber-700 text-xs font-medium px-4 py-1 rounded-full mb-4">JADWAL</span>
//                 <h3 className="text-xl font-semibold mb-3 leading-tight">Pelebaran Jalan Raya Sawangan Masuk Program Prioritas 2026</h3>
//                 <p className="text-zinc-600 text-sm leading-relaxed mb-6">
//                   Pemkot Depok menetapkan pelebaran Jalan Raya Sawangan sebagai program strategis tahun ini guna mengurai kemacetan. Pelaksanaannya diawasi langsung bersama KPK untuk memastikan transparansi anggaran.
//                 </p>
//                 <div className="text-xs text-zinc-500 flex justify-between">
//                   <span>30 Jan 2026</span>
//                   <span>Dinas PUPR Depok</span>
//                 </div>
//               </div>
//             </motion.div>

//             {/* Card 3 - Pink */}
//             <motion.div 
//               whileHover={{ y: -10, scale: 1.03 }}
//               className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-pink-100 group"
//             >
//               <div className="h-2 bg-gradient-to-r from-pink-500 to-rose-600"></div>
//               <div className="p-8">
//                 <div className="w-12 h-12 bg-pink-100 rounded-2xl flex items-center justify-center text-3xl mb-6">
//                   ⚠️
//                 </div>
//                 <span className="inline-block bg-pink-100 text-pink-700 text-xs font-medium px-4 py-1 rounded-full mb-4">HIMBAUAN</span>
//                 <h3 className="text-xl font-semibold mb-3 leading-tight">Kali Meluap Akibat Hujan Deras, Warga Diminta Waspada</h3>
//                 <p className="text-zinc-600 text-sm leading-relaxed mb-6">
//                   Menjelang musim hujan, warga diimbau untuk tidak membuang sampah di saluran drainase demi mencegah banjir.
//                 </p>
//                 <div className="text-xs text-zinc-500 flex justify-between">
//                   <span>19 Apr 2026</span>
//                   <span>BPBD Depok</span>
//                 </div>
//               </div>
//             </motion.div>
//           </div>

//           {/* Button */}
//           <div className="flex justify-center mt-12">
           
//           </div>
//         </div>
//       </section>

//             {/* Section Cara Penggunaan */}
//       <section className="py-24 px-6 bg-gradient-to-br from-[#fbdce6] via-white to-[#e3f5ed]">
//         <div className="max-w-5xl mx-auto">
//           <div className="text-center mb-16">
//             <div className="inline-block bg-pink-100 text-pink-600 px-5 py-2 rounded-full text-sm font-medium mb-4">
//               CARA PENGGUNAAN
//             </div>
//             <h2 className="text-5xl font-bold tracking-tight mb-4">
//               Lapor Semudah <span style={{ color: '#e83e7e' }}>4 Langkah</span>
//             </h2>
//             <p className="text-xl text-zinc-600">
//               Laporan dengan nyaman tanpa ada nya tumpuk berkas yang menumpuk.
//             </p>
//           </div>

//           <div className="relative max-w-3xl mx-auto">
//             {/* Vertical Line */}
//             <div className="absolute left-8 top-8 bottom-8 w-1 bg-gradient-to-b from-pink-300 via-green-300 to-pink-300 rounded-full"></div>

//             <div className="space-y-16">
//               {[
//                 {
//                   num: "1",
//                   color: "pink",
//                   title: "Daftar & Masuk",
//                   desc: "Login dengan akun yang sudah terdaftar, jika belum punya akun bisa daftar dengan register"
//                 },
//                 {
//                   num: "2",
//                   color: "green",
//                   title: "Tulis Laporan",
//                   desc: "Deskripsikan permasalahan yang kamu temui, pilih kategori yang sesuai, lampirkan foto sebagai bukti, dan tandai lokasi di peta."
//                 },
//                 {
//                   num: "3",
//                   color: "pink",
//                   title: "Kirim & Pantau",
//                   desc: "Jika sudah membuat laporan, kamu kirim lalu tunggu update selanjutnya, admin akan menugaskan petugas ke lokasi"
//                 },
//                 {
//                   num: "4",
//                   color: "green",
//                   title: "Masalah Terselesaikan",
//                   desc: "Setelah laporan selesai ditangani, kamu dapat berikan penilaian terhadap kinerja penanganan untuk terus meningkatkan kualitas layanan."
//                 }
//               ].map((step, i) => (
//                 <motion.div
//                   key={i}
//                   whileHover={{ x: 15 }}
//                   className="relative flex gap-8 group"
//                 >
//                   {/* Number Circle */}
//                   <div className={`w-16 h-16 flex-shrink-0 rounded-2xl flex items-center justify-center text-3xl font-bold text-white shadow-md z-10 transition-all group-hover:scale-110
//                     ${step.color === 'pink' ? 'bg-pink-500' : 'bg-green-600'}`}>
//                     {step.num}
//                   </div>

//                   {/* Content */}
//                   <div className="pt-3">
//                     <h3 className="text-2xl font-semibold mb-3 group-hover:text-pink-600 transition-colors">
//                       {step.title}
//                     </h3>
//                     <p className="text-zinc-600 leading-relaxed">
//                       {step.desc}
//                     </p>
//                   </div>
//                 </motion.div>
//               ))}
//             </div>
//           </div>
//         </div>
//       </section>

//             {/* Section Testimoni */}
//       <section className="py-24 px-6 bg-gradient-to-br from-[#fad8eb] via-[#f0f9ff] to-[#d8f8e7]">
//         <div className="max-w-6xl mx-auto">
//           <div className="text-center mb-16">
//             <div className="inline-block bg-green-100 text-green-700 px-5 py-2 rounded-full text-sm font-medium mb-4">
//               TESTIMONI
//             </div>
//             <h2 className="text-5xl font-bold tracking-tight mb-4">
//               Apa Kata Mereka?
//             </h2>
//             <p className="text-xl text-zinc-600">
//               Ribuan warga Depok sudah merasakan manfaatnya.
//             </p>
//           </div>

//           <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
//             {[
//               {
//                 quote: "Simpel banget! Foto, tulis lokasi, kirim — selesai. Nggak perlu ribet ke kantor kelurahan segala.",
//                 name: "Syafa Maisa",
//                 location: "Sukmajaya, Depok",
//                 initial: "SM",
//                 color: "green"
//               },
//               {
//                 quote: "Jalan berlubang di depan rumah saya udah bikin motor tetangga jatuh. Setelah lapor, 4 hari kemudian ada tim datang nambal. Cepet banget, jujur kaget.",
//                 name: "Shaqinah Aurel",
//                 location: "Cinere, Depok",
//                 initial: "SA",
//                 color: "pink"
//               },
//               {
//                 quote: "Web nya cantik bangett dan sangat tidak membingungkan suka bangettt. Laporannya juga cepat ditanggapi, semoga terus ditingkatkan ya!",
//                 name: "Deswita Anggraini",
//                 location: "Pancoran Mas, Depok",
//                 initial: "DA",
//                 color: "green"
//               },
//               {
//                 quote: "Lampu jalan depan kompleks mati hampir 2 bulan. Sudah lapor ke RT, belum ada kabar. Coba Mau Lapor — 6 hari langsung nyala lagi. Mantap!",
//                 name: "Iqlima ",
//                 location: "Sawangan, Depok",
//                 initial: "IQ",
//                 color: "pink"
//               },
//               {
//                 quote: "Lampu jalan di kompleks kami mati sebulan, sudah lapor ke kelurahan tapi ada respons. Pakai Mau Lapor, seminggu sudah nyala lagi!",
//                 name: "Nur Fatihah Damayanti",
//                 location: "Limo, Depok",
//                 initial: "NFD",
//                 color: "green"
//               },
//               {
//                 quote: "terimakasih sudah membuat platform ini, sangat membantu untuk menyampaikan laporan dengan mudah dan cepat. Semoga terus berkembang dan memberikan dampak positif bagi masyarakat Depok.",
//                 name: "Akyjay",
//                 location: "Beji, Depok",
//                 initial: "Akj",
//                 color: "pink"
//               }
//             ].map((testi, i) => (
//               <motion.div
//                 key={i}
//                 whileHover={{ y: -8, scale: 1.03 }}
//                 className="bg-white rounded-3xl p-8 shadow-sm hover:shadow-xl transition-all border border-zinc-100"
//               >
//                 <div className="flex mb-6">
//                   {[...Array(5)].map((_, i) => (
//                     <span key={i} className="text-yellow-400 text-xl">★</span>
//                   ))}
//                 </div>

//                 <p className="text-zinc-700 leading-relaxed italic mb-8">
//                   "{testi.quote}"
//                 </p>

//                 <div className="flex items-center gap-4">
//                   <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-white font-semibold text-lg
//                     ${testi.color === 'pink' ? 'bg-pink-500' : 'bg-green-600'}`}>
//                     {testi.initial}
//                   </div>
//                   <div>
//                     <p className="font-semibold">{testi.name}</p>
//                     <p className="text-sm text-zinc-500">{testi.location}</p>
//                   </div>
//                 </div>
//               </motion.div>
//             ))}
//           </div>
//         </div>
//       </section>

//             {/* Section Peta Wilayah - Versi Clean */}
//       <section className="py-24 px-6 bg-gradient-to-br from-[#fbdce6] via-white to-[#e3f5ed]">
//         <div className="max-w-6xl mx-auto">
//           <div className="text-center mb-16">
//             <div className="inline-block bg-green-100 text-green-700 px-5 py-2 rounded-full text-sm font-medium mb-4">
//               DAFTAR KECAMATAN
//             </div>
//             <h2 className="text-5xl font-bold tracking-tight mb-4">
//               Seluruh Kecamatan <span style={{ color: '#e83e7e' }}>Kota Depok</span>
//             </h2>
//             <p className="text-xl text-zinc-600">
//               11 Kecamatan siap menerima laporan dari warganya. Klik kecamatanmu!
//             </p>
//           </div>

//           {/* Peta Container */}
//           <div className="relative bg-white rounded-[3rem] p-12 shadow-xl border border-zinc-100 overflow-hidden">
//             {/* Grid Background */}
//             <div className="absolute inset-0 bg-[radial-gradient(#e83e7e15_1px,transparent_1px)] [background-size:40px_40px]"></div>

//             <div className="relative min-h-[520px] flex items-center justify-center">
//               <div className="grid grid-cols-3 md:grid-cols-4 gap-6 relative z-10">
//                 {[
//                   { name: "Beji", color: "pink" },
//                   { name: "Limo", color: "green" },
//                   { name: "Cinere", color: "pink" },
//                   { name: "Bojongsari", color: "pink" },
//                   { name: "Sukmajaya", color: "green" },
//                   { name: "Pancoran Mas", color: "pink" },
//                   { name: "Cilodong", color: "green" },
//                   { name: "Cipayung", color: "pink" },
//                   { name: "Cimanggis", color: "pink" },
//                   { name: "Tapos", color: "green" },
//                   { name: "Sawangan", color: "pink" },
//                 ].map((kec, i) => (
//                   <motion.div
//                     key={i}
//                     whileHover={{ scale: 1.12, y: -8 }}
//                     transition={{ type: "spring", stiffness: 400 }}
//                     className={`group relative bg-white border-2 rounded-2xl p-6 shadow-md cursor-pointer flex flex-col items-center justify-center text-center hover:shadow-2xl transition-all
//                       ${kec.color === 'pink' ? 'border-pink-400 hover:border-pink-500' : 'border-green-500 hover:border-green-600'}`}
//                   >
//                     <div className={`w-6 h-6 rounded-full flex items-center justify-center text-white text-xs mb-3 shadow
//                       ${kec.color === 'pink' ? 'bg-pink-500' : 'bg-green-600'}`}>
//                       📍
//                     </div>
//                     <p className="font-semibold text-lg mb-1">{kec.name}</p>
//                     <p className="text-xs text-zinc-500 group-hover:text-pink-600 transition-colors">
//                       Lihat kecamatan mu!
//                     </p>
//                   </motion.div>
//                 ))}
//               </div>
//             </div>

//             {/* Legend */}
//             <div className="absolute bottom-8 right-8 bg-white/90 backdrop-blur-md px-5 py-3 rounded-2xl shadow flex items-center gap-6 text-sm">
//               <div className="flex items-center gap-2">
//                 <div className="w-4 h-4 bg-pink-500 rounded-full"></div>
//                 <span>Kecamatan</span>
//               </div>
              
//             </div>
//           </div>

//           <p className="text-center text-zinc-500 mt-8">
//             Daftar Kecamatan Kota Depok, Jawa Barat
//           </p>
//         </div>
//       </section>

//            {/* Footer - Dark Version sesuai gambar */}
//       <footer className="bg-[#0f172a] text-white py-20">
//         <div className="max-w-7xl mx-auto px-6">
//           <div className="grid md:grid-cols-4 gap-10">
            
//             {/* Brand */}
//             <div>
//               <h2 className="text-4xl font-bold tracking-tighter mb-4">
//                 MAU <span className="text-pink-500">LAPOR</span>
//               </h2>
//               <p className="text-zinc-400 leading-relaxed text-sm">
//                 Platform pengaduan masyarakat digital<br />
//                 Kota Depok. Ayo tunjukan suaramu, karna dari suaramu bisa mengubah Depok menjadi lebih baik lagi.
//               </p>
              
//               <div className="flex gap-4 mt-8">
//                 <div className="w-9 h-9 rounded-full border border-zinc-700 flex items-center justify-center hover:bg-zinc-800 transition cursor-pointer">𝕏</div>
//                 <div className="w-9 h-9 rounded-full border border-zinc-700 flex items-center justify-center hover:bg-zinc-800 transition cursor-pointer">📘</div>
//                 <div className="w-9 h-9 rounded-full border border-zinc-700 flex items-center justify-center hover:bg-zinc-800 transition cursor-pointer">📷</div>
//               </div>
//             </div>

//             {/* Platform */}
//             <div>
//               <h3 className="font-semibold mb-5 text-zinc-300">PLATFORM</h3>
//               <ul className="space-y-3 text-zinc-400 text-sm">
//                 <li className="hover:text-white transition cursor-pointer">Buat Laporan</li>
//                 <li className="hover:text-white transition cursor-pointer">Pantau Laporan</li>
//                 <li className="hover:text-white transition cursor-pointer">Dashboard Publik</li>
//                 <li className="hover:text-white transition cursor-pointer">Peta Wilayah</li>
//               </ul>
//             </div>

//             {/* Tentang */}
//             <div>
//               <h3 className="font-semibold mb-5 text-zinc-300">TENTANG</h3>
//               <ul className="space-y-3 text-zinc-400 text-sm">
//                 <li className="hover:text-white transition cursor-pointer">Tentang Kami</li>
//                 <li className="hover:text-white transition cursor-pointer">Cara Kerja</li>
//                 <li className="hover:text-white transition cursor-pointer">Blog & Berita</li>
//                 <li className="hover:text-white transition cursor-pointer">Testimoni</li>
//               </ul>
//             </div>

//             {/* Bantuan */}
//             <div>
//               <h3 className="font-semibold mb-5 text-zinc-300">BANTUAN</h3>
//               <ul className="space-y-3 text-zinc-400 text-sm">
//                 <li className="hover:text-white transition cursor-pointer">FAQ</li>
//                 <li className="hover:text-white transition cursor-pointer">Hubungi Kami</li>
//                 <li className="hover:text-white transition cursor-pointer">Kebijakan Privasi</li>
//                 <li className="hover:text-white transition cursor-pointer">Syarat & Ketentuan</li>
//               </ul>
//             </div>
//           </div>

//           <div className="border-t border-zinc-800 mt-16 pt-8 text-center text-xs text-zinc-500">
//             © 2026 MAU LAPOR - Dikelola oleh Pemerintah Kota Depok (cey)
//           </div>
//         </div>
//       </footer>
//     </div>
//   );
// }

'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Send } from 'lucide-react';
import Link from "next/link";
import { useRouter } from "next/navigation";

// Animated Counter Component
const AnimatedCounter = ({ end, suffix = "", className = "", ...props }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 2000;
    const increment = Math.ceil(end / 60);

    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, 35);

    return () => clearInterval(timer);
  }, [end]);

  return (
    <p className={className} {...props}>
      {count.toLocaleString()}{suffix}
    </p>
  );
};

export default function MauLaporLanding() {
  const router = useRouter();

  const pink = '#e83e7e';
  const green = '#4caf7e';

  const handleReport = () => {
    const token = localStorage.getItem("token");
    const role = localStorage.getItem("role");

    if (!token) {
      router.push("/login");
      return;
    }

    if (role === "user") {
      router.push("/dashboard");
    } else if (role === "admin") {
      router.push("/admin");
    } else if (role === "super_admin") {
      router.push("/super-admin");
    } else {
      router.push("/login");
    }
  };

  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  // Animation Variants
  const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } }
  };

  const staggerContainer = {
    initial: { opacity: 0 },
    animate: {
      opacity: 1,
      transition: { staggerChildren: 0.12, delayChildren: 0.2 }
    }
  };

  const cardVariant = {
    initial: { opacity: 0, y: 50, scale: 0.95 },
    animate: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.6 } }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#fff0f5] via-[#f8f4f9] to-[#f0e3e8] text-zinc-900 font-sans overflow-hidden">
      {/* Navbar */}
      <nav className="fixed top-0 w-full bg-white/90 backdrop-blur-md z-50 border-b border-zinc-100">
        <div className="max-w-7xl mx-auto px-8 py-5 flex justify-between items-center">
          <motion.h1 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-3xl font-bold tracking-tighter" 
            style={{ color: green }}
          >
            MAU <span className="text-pink-500">LAPOR</span>
          </motion.h1>

          <div className="flex items-center gap-4">
            <Link href="/login">
              <motion.button 
                whileHover={{ scale: 1.05 }} 
                whileTap={{ scale: 0.95 }}
                className="px-7 py-2.5 rounded-full border border-zinc-300 hover:bg-zinc-50 transition font-medium"
              >
                Masuk
              </motion.button>
            </Link>

            <Link href="/register">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-7 py-2.5 rounded-full text-white font-semibold transition hover:scale-105"
                style={{ background: `linear-gradient(to right, ${pink}, ${green})` }}
              >
                Daftar
              </motion.button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-28 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 bg-white/80 backdrop-blur px-6 py-2.5 rounded-full border border-zinc-200 mb-10"
          >
            <span className="text-sm font-medium tracking-wide">PLATFORM PENGADUAN DIGITAL</span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-6xl md:text-7xl font-bold leading-[1.1] mb-6 tracking-tighter"
          >
            Depok <span style={{ color: pink }}>Lebih baik,</span><br />
            Dimulai <span style={{ color: green }}>dari kamu</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-xl md:text-2xl text-zinc-600 max-w-3xl mx-auto leading-relaxed"
          >
            Satu laporan bisa menggerakkan banyak hal. Mulai sekarang.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="flex flex-wrap justify-center gap-5 mt-12"
          >
            <motion.button
              onClick={handleReport}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
              className="px-9 py-4 rounded-full text-white font-semibold text-lg flex items-center gap-3 hover:scale-105 transition shadow-lg"
              style={{ background: `linear-gradient(to right, ${pink}, ${green})` }}
            >
              <Send className="w-5 h-5" />
              Buat Laporan
            </motion.button>
          </motion.div>

          {/* Stats dengan Animasi Count Up */}
          <motion.div 
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-10 text-center"
          >
            <motion.div variants={fadeInUp}>
              <AnimatedCounter end={2400} suffix="+" className="text-5xl font-bold" style={{ color: pink }} />
              <p className="text-zinc-500 mt-1">Laporan Masuk</p>
            </motion.div>
            <motion.div variants={fadeInUp}>
              <AnimatedCounter end={89} suffix="%" className="text-5xl font-bold" style={{ color: green }} />
              <p className="text-zinc-500 mt-1">Tertangani</p>
            </motion.div>
            <motion.div variants={fadeInUp}>
              <AnimatedCounter end={11} className="text-5xl font-bold" style={{ color: pink }} />
              <p className="text-zinc-500 mt-1">Kecamatan</p>
            </motion.div>
            <motion.div variants={fadeInUp}>
              <p className="text-5xl font-bold" style={{ color: green }}>24/7</p>
              <p className="text-zinc-500 mt-1">Siap Melayani</p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Section Apa itu Mau Lapor? */}
      <motion.section 
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
        variants={fadeInUp}
        className="py-24 px-6 bg-gradient-to-br from-[#fad8eb] via-[#f0f9ff] to-[#d8f8e7]"
      >
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <img 
              src="/lapor.png" 
              alt="Tim Mau Lapor" 
              className="rounded-3xl shadow-xl w-full"
            />
            <div className="absolute -bottom-6 -right-6 bg-[#e83e7e] text-white p-6 rounded-3xl shadow-lg">
              <p className="text-5xl font-bold">11</p>
              <p className="text-lg -mt-1">Kecamatan</p>
              <p className="text-sm opacity-90">Depok</p>
            </div>
          </motion.div>

          <div>
            <div className="inline-block bg-green-100 text-green-700 px-5 py-2 rounded-full text-sm font-medium mb-6">
              TENTANG KAMI
            </div>
            
            <h2 className="text-5xl font-bold leading-tight mb-8">
              Apa itu <span style={{ color: '#e83e7e' }}>Mau Lapor?</span>
            </h2>

            <div className="space-y-6 text-zinc-600 leading-relaxed text-lg">
              <p>
                Mau Lapor adalah ruang digital di mana suara warga Kota Depok benar-benar didengar bukan diabaikan, bukan ditunda.
              </p>
              <p>
                Kami tahu rasanya lapor ke sana-sini tapi tidak ada yang berubah. Makanya kami buat platform ini: sederhana, cepat, dan langsung sampai ke tangan yang bertanggung jawab dalam hitungan menit, bukan minggu.
              </p>
              <p>
                Dibuat oleh warga, untuk warga. Karena perubahan kota dimulai dari keberanian kamu untuk bicara.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 mt-10">
              <motion.div whileInView={{ opacity: 1, scale: 1 }} initial={{ opacity: 0, scale: 0.8 }} className="bg-green-100 text-green-700 px-5 py-2.5 rounded-full text-sm font-medium flex items-center gap-2">
                ✅ Terverifikasi Resmi
              </motion.div>
              <motion.div whileInView={{ opacity: 1, scale: 1 }} initial={{ opacity: 0, scale: 0.8 }} transition={{ delay: 0.1 }} className="bg-pink-100 text-pink-700 px-5 py-2.5 rounded-full text-sm font-medium flex items-center gap-2">
                ⚡ Respons Cepat
              </motion.div>
              <motion.div whileInView={{ opacity: 1, scale: 1 }} initial={{ opacity: 0, scale: 0.8 }} transition={{ delay: 0.2 }} className="bg-purple-100 text-purple-700 px-5 py-2.5 rounded-full text-sm font-medium flex items-center gap-2">
                🔒 Aman & Rahasia
              </motion.div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Section Manfaat & Fitur */}
      <section className="py-24 px-6 bg-gradient-to-br from-[#fbdce6] via-white to-[#e3f5ed]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-block bg-green-100 text-green-700 px-5 py-2 rounded-full text-sm font-medium mb-4">
              MANFAAT & FITUR
            </div>
            <h2 className="text-5xl font-bold tracking-tight mb-4">
              Kenapa Pilih <span style={{ color: '#e83e7e' }}>Mau Lapor?</span>
            </h2>
            <p className="text-xl text-zinc-600 max-w-2xl mx-auto">
              Semua yang kamu butuhkan untuk menyampaikan laporan dengan percaya diri ada di sini.
            </p>
          </div>

          <motion.div 
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid md:grid-cols-3 gap-8 "
          >
            {[
              { icon: "💬", title: "Laporan Mudah", desc: "Buat laporan dengan menggunakan semua fitur yang ada lalu kirim, sangat lah mudah.", color: "pink" },
              { icon: "📊", title: "Pantau Status ", desc: "Lihat perkembangan laporan kamu secara langsung. Dari diterima, diproses, hingga diselesaikan.", color: "green" },
              { icon: "🛡️", title: "Identitas Terlindungi", desc: "Laporan dengan munggunakan email dengan password yang di jaga dengan aman.", color: "pink" },
              { icon: "🗺️", title: "Berbasis Lokasi", desc: "Tandai lokasi dengan langsung klik di peta lokasi, atau ketik manual.", color: "green" },
              { icon: "✨", title: "Penjelasan dan penilaian", desc: "Dapat pemberitahuan langsung saat ada update di laporan kamu melalui email atau WhatsApp.", color: "pink" },
              { icon: "📊", title: "Dashboard Publik", desc: "Lihat semua laporan warga secara terbuka, dan juga bisa memberikan komentar pada laporan yang sudah terkirim.", color: "green" },
            ].map((item, i) => (
              <motion.div
                key={i}
                variants={cardVariant}
                whileHover={{ y: -15, scale: 1.06 }}
                className="group bg-pink/70 backdrop-blur-md border border-green-200 hover:border-green-300 rounded-3xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer"
              >
                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center text-4xl mb-6 transition-all group-hover:scale-125 group-hover:rotate-6 origin-top-left
                  ${item.color === 'pink' ? 'bg-pink-100 text-pink-600' : 'bg-green-100 text-green-600'}`}>
                  {item.icon}
                </div>
                <h3 className="text-2xl font-semibold mb-4 transition-colors group-hover:text-green-700">
                  {item.title}
                </h3>
                <p className="text-zinc-600 leading-relaxed">
                  {item.desc}
                </p>
                <div className="h-1 w-0 bg-gradient-to-r from-pink-500 to-green-500 mt-8 rounded-full group-hover:w-16 transition-all duration-500"></div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Section Info Terkini */}
      <section className="py-24 px-6 bg-gradient-to-br from-[#fad8eb] via-[#f0f9ff] to-[#d8f8e7]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-block bg-green-100 text-green-700 px-5 py-2 rounded-full text-sm font-medium mb-4">
              PENGUMUMAN & BERITA
            </div>
            <h2 className="text-5xl font-bold tracking-tight mb-4">
              Info Terkini <span style={{ color: '#e83e7e' }}>Kota Depok</span>
            </h2>
            <p className="text-xl text-zinc-600 max-w-2xl mx-auto">
              Update terbaru seputar penanganan laporan dan kegiatan pemerintah kota.
            </p>
          </div>

          <motion.div 
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid md:grid-cols-3 gap-8"
          >
            <motion.div variants={cardVariant} whileHover={{ y: -10, scale: 1.03 }} className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-green-100 group">
              <div className="h-2 bg-gradient-to-r from-green-500 to-emerald-600"></div>
              <div className="p-8">
                <div className="w-12 h-12 bg-green-100 rounded-2xl flex items-center justify-center text-3xl mb-6">🛣️</div>
                <span className="inline-block bg-green-100 text-green-700 text-xs font-medium px-4 py-1 rounded-full mb-4">PERSIAPAN</span>
                <h3 className="text-xl font-semibold mb-3 leading-tight">Hitung Mundur Porprov XV Jabar 2026 Resmi Dimulai</h3>
                <p className="text-zinc-600 text-sm leading-relaxed mb-6">
                  Kota Depok siap menjadi tuan rumah Pekan Olahraga Provinsi Jawa Barat XV. Countdown diluncurkan di Depok Open Space, dengan sisa 193 hari menuju pelaksanaan.
                </p>
                <div className="text-xs text-zinc-500 flex justify-between">
                  <span>26 Apr 2026 </span>
                  <span>Diskominfo Depok</span>
                </div>
              </div>
            </motion.div>

            <motion.div variants={cardVariant} whileHover={{ y: -10, scale: 1.03 }} className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-orange-100 group">
              <div className="h-2 bg-gradient-to-r from-orange-500 to-amber-600"></div>
              <div className="p-8">
                <div className="w-12 h-12 bg-orange-100 rounded-2xl flex items-center justify-center text-3xl mb-6">🔧</div>
                <span className="inline-block bg-amber-100 text-amber-700 text-xs font-medium px-4 py-1 rounded-full mb-4">JADWAL</span>
                <h3 className="text-xl font-semibold mb-3 leading-tight">Pelebaran Jalan Raya Sawangan Masuk Program Prioritas 2026</h3>
                <p className="text-zinc-600 text-sm leading-relaxed mb-6">
                  Pemkot Depok menetapkan pelebaran Jalan Raya Sawangan sebagai program strategis tahun ini guna mengurai kemacetan. Pelaksanaannya diawasi langsung bersama KPK untuk memastikan transparansi anggaran.
                </p>
                <div className="text-xs text-zinc-500 flex justify-between">
                  <span>30 Jan 2026</span>
                  <span>Dinas PUPR Depok</span>
                </div>
              </div>
            </motion.div>

            <motion.div variants={cardVariant} whileHover={{ y: -10, scale: 1.03 }} className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-pink-100 group">
              <div className="h-2 bg-gradient-to-r from-pink-500 to-rose-600"></div>
              <div className="p-8">
                <div className="w-12 h-12 bg-pink-100 rounded-2xl flex items-center justify-center text-3xl mb-6">⚠️</div>
                <span className="inline-block bg-pink-100 text-pink-700 text-xs font-medium px-4 py-1 rounded-full mb-4">HIMBAUAN</span>
                <h3 className="text-xl font-semibold mb-3 leading-tight">Kali Meluap Akibat Hujan Deras, Warga Diminta Waspada</h3>
                <p className="text-zinc-600 text-sm leading-relaxed mb-6">
                  Menjelang musim hujan, warga diimbau untuk tidak membuang sampah di saluran drainase demi mencegah banjir.
                </p>
                <div className="text-xs text-zinc-500 flex justify-between">
                  <span>19 Apr 2026</span>
                  <span>BPBD Depok</span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Section Cara Penggunaan */}
      <section className="py-24 px-6 bg-gradient-to-br from-[#fbdce6] via-white to-[#e3f5ed]">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-block bg-pink-100 text-pink-600 px-5 py-2 rounded-full text-sm font-medium mb-4">
              CARA PENGGUNAAN
            </div>
            <h2 className="text-5xl font-bold tracking-tight mb-4">
              Lapor Semudah <span style={{ color: '#e83e7e' }}>4 Langkah</span>
            </h2>
            <p className="text-xl text-zinc-600">
              Laporan dengan nyaman tanpa ada nya tumpuk berkas yang menumpuk.
            </p>
          </div>

          <div className="relative max-w-3xl mx-auto">
            <div className="absolute left-8 top-8 bottom-8 w-1 bg-gradient-to-b from-pink-300 via-green-300 to-pink-300 rounded-full"></div>

            <motion.div 
              variants={staggerContainer}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              className="space-y-16"
            >
              {[
                { num: "1", color: "pink", title: "Daftar & Masuk", desc: "Login dengan akun yang sudah terdaftar, jika belum punya akun bisa daftar dengan register" },
                { num: "2", color: "green", title: "Tulis Laporan", desc: "Deskripsikan permasalahan yang kamu temui, pilih kategori yang sesuai, lampirkan foto sebagai bukti, dan tandai lokasi di peta." },
                { num: "3", color: "pink", title: "Kirim & Pantau", desc: "Jika sudah membuat laporan, kamu kirim lalu tunggu update selanjutnya, admin akan menugaskan petugas ke lokasi" },
                { num: "4", color: "green", title: "Masalah Terselesaikan", desc: "Setelah laporan selesai ditangani, kamu dapat berikan penilaian terhadap kinerja penanganan untuk terus meningkatkan kualitas layanan." }
              ].map((step, i) => (
                <motion.div
                  key={i}
                  variants={fadeInUp}
                  whileHover={{ x: 15 }}
                  className="relative flex gap-8 group"
                >
                  <div className={`w-16 h-16 flex-shrink-0 rounded-2xl flex items-center justify-center text-3xl font-bold text-white shadow-md z-10 transition-all group-hover:scale-110
                    ${step.color === 'pink' ? 'bg-pink-500' : 'bg-green-600'}`}>
                    {step.num}
                  </div>
                  <div className="pt-3">
                    <h3 className="text-2xl font-semibold mb-3 group-hover:text-pink-600 transition-colors">
                      {step.title}
                    </h3>
                    <p className="text-zinc-600 leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Section Testimoni */}
      <section className="py-24 px-6 bg-gradient-to-br from-[#fad8eb] via-[#f0f9ff] to-[#d8f8e7]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-block bg-green-100 text-green-700 px-5 py-2 rounded-full text-sm font-medium mb-4">
              TESTIMONI
            </div>
            <h2 className="text-5xl font-bold tracking-tight mb-4">
              Apa Kata Mereka?
            </h2>
            <p className="text-xl text-zinc-600">
              Ribuan warga Depok sudah merasakan manfaatnya.
            </p>
          </div>

          <motion.div 
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {[
              { quote: "Simpel banget! Foto, tulis lokasi, kirim — selesai. Nggak perlu ribet ke kantor kelurahan segala.", name: "Syafa Maisa", location: "Sukmajaya, Depok", initial: "SM", color: "green" },
              { quote: "Jalan berlubang di depan rumah saya udah bikin motor tetangga jatuh. Setelah lapor, 4 hari kemudian ada tim datang nambal. Cepet banget, jujur kaget.", name: "Shaqinah Aurel", location: "Cinere, Depok", initial: "SA", color: "pink" },
              { quote: "Web nya cantik bangett dan sangat tidak membingungkan suka bangettt. Laporannya juga cepat ditanggapi, semoga terus ditingkatkan ya!", name: "Deswita Anggraini", location: "Pancoran Mas, Depok", initial: "DA", color: "green" },
              { quote: "Lampu jalan depan kompleks mati hampir 2 bulan. Sudah lapor ke RT, belum ada kabar. Coba Mau Lapor — 6 hari langsung nyala lagi. Mantap!", name: "Iqlima ", location: "Sawangan, Depok", initial: "IQ", color: "pink" },
              { quote: "Lampu jalan di kompleks kami mati sebulan, sudah lapor ke kelurahan tapi ada respons. Pakai Mau Lapor, seminggu sudah nyala lagi!", name: "Nur Fatihah Damayanti", location: "Limo, Depok", initial: "NFD", color: "green" },
              { quote: "terimakasih sudah membuat platform ini, sangat membantu untuk menyampaikan laporan dengan mudah dan cepat. Semoga terus berkembang dan memberikan dampak positif bagi masyarakat Depok.", name: "Akyjay", location: "Beji, Depok", initial: "Akj", color: "pink" }
            ].map((testi, i) => (
              <motion.div
                key={i}
                variants={cardVariant}
                whileHover={{ y: -8, scale: 1.03 }}
                className="bg-white rounded-3xl p-8 shadow-sm hover:shadow-xl transition-all border border-zinc-100"
              >
                <div className="flex mb-6">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-yellow-400 text-xl">★</span>
                  ))}
                </div>
                <p className="text-zinc-700 leading-relaxed italic mb-8">
                  "{testi.quote}"
                </p>
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-white font-semibold text-lg
                    ${testi.color === 'pink' ? 'bg-pink-500' : 'bg-green-600'}`}>
                    {testi.initial}
                  </div>
                  <div>
                    <p className="font-semibold">{testi.name}</p>
                    <p className="text-sm text-zinc-500">{testi.location}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Section Peta Wilayah */}
      <section className="py-24 px-6 bg-gradient-to-br from-[#fbdce6] via-white to-[#e3f5ed]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-block bg-green-100 text-green-700 px-5 py-2 rounded-full text-sm font-medium mb-4">
              DAFTAR KECAMATAN
            </div>
            <h2 className="text-5xl font-bold tracking-tight mb-4">
              Seluruh Kecamatan <span style={{ color: '#e83e7e' }}>Kota Depok</span>
            </h2>
            <p className="text-xl text-zinc-600">
              11 Kecamatan siap menerima laporan dari warganya. Klik kecamatanmu!
            </p>
          </div>

          <div className="relative bg-white rounded-[3rem] p-12 shadow-xl border border-zinc-100 overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(#e83e7e15_1px,transparent_1px)] [background-size:40px_40px]"></div>

            <div className="relative min-h-[520px] flex items-center justify-center">
              <motion.div 
                variants={staggerContainer}
                initial="initial"
                whileInView="animate"
                viewport={{ once: true }}
                className="grid grid-cols-3 md:grid-cols-4 gap-6 relative z-10"
              >
                {[
                  { name: "Beji", color: "pink" },
                  { name: "Limo", color: "green" },
                  { name: "Cinere", color: "pink" },
                  { name: "Bojongsari", color: "pink" },
                  { name: "Sukmajaya", color: "green" },
                  { name: "Pancoran Mas", color: "pink" },
                  { name: "Cilodong", color: "green" },
                  { name: "Cipayung", color: "pink" },
                  { name: "Cimanggis", color: "pink" },
                  { name: "Tapos", color: "green" },
                  { name: "Sawangan", color: "pink" },
                ].map((kec, i) => (
                  <motion.div
                    key={i}
                    variants={cardVariant}
                    whileHover={{ scale: 1.12, y: -8 }}
                    transition={{ type: "spring", stiffness: 400 }}
                    className={`group relative bg-white border-2 rounded-2xl p-6 shadow-md cursor-pointer flex flex-col items-center justify-center text-center hover:shadow-2xl transition-all
                      ${kec.color === 'pink' ? 'border-pink-400 hover:border-pink-500' : 'border-green-500 hover:border-green-600'}`}
                  >
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center text-white text-xs mb-3 shadow
                      ${kec.color === 'pink' ? 'bg-pink-500' : 'bg-green-600'}`}>
                      📍
                    </div>
                    <p className="font-semibold text-lg mb-1">{kec.name}</p>
                    <p className="text-xs text-zinc-500 group-hover:text-pink-600 transition-colors">
                      Lihat kecamatan mu!
                    </p>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </div>

          <p className="text-center text-zinc-500 mt-8">
            Daftar Kecamatan Kota Depok, Jawa Barat
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0f172a] text-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-10">
            <div>
              <h2 className="text-4xl font-bold tracking-tighter mb-4">
                MAU <span className="text-pink-500">LAPOR</span>
              </h2>
              <p className="text-zinc-400 leading-relaxed text-sm">
                Platform pengaduan masyarakat digital<br />
                Kota Depok. Ayo tunjukan suaramu, karna dari suaramu bisa mengubah Depok menjadi lebih baik lagi.
              </p>
              <div className="flex gap-4 mt-8">
                <div className="w-9 h-9 rounded-full border border-zinc-700 flex items-center justify-center hover:bg-zinc-800 transition cursor-pointer">𝕏</div>
                <div className="w-9 h-9 rounded-full border border-zinc-700 flex items-center justify-center hover:bg-zinc-800 transition cursor-pointer">📘</div>
                <div className="w-9 h-9 rounded-full border border-zinc-700 flex items-center justify-center hover:bg-zinc-800 transition cursor-pointer">📷</div>
              </div>
            </div>

            <div>
              <h3 className="font-semibold mb-5 text-zinc-300">PLATFORM</h3>
              <ul className="space-y-3 text-zinc-400 text-sm">
                <li className="hover:text-white transition cursor-pointer">Buat Laporan</li>
                <li className="hover:text-white transition cursor-pointer">Pantau Laporan</li>
                <li className="hover:text-white transition cursor-pointer">Dashboard Publik</li>
                <li className="hover:text-white transition cursor-pointer">Peta Wilayah</li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-5 text-zinc-300">TENTANG</h3>
              <ul className="space-y-3 text-zinc-400 text-sm">
                <li className="hover:text-white transition cursor-pointer">Tentang Kami</li>
                <li className="hover:text-white transition cursor-pointer">Cara Kerja</li>
                <li className="hover:text-white transition cursor-pointer">Blog & Berita</li>
                <li className="hover:text-white transition cursor-pointer">Testimoni</li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-5 text-zinc-300">BANTUAN</h3>
              <ul className="space-y-3 text-zinc-400 text-sm">
                <li className="hover:text-white transition cursor-pointer">FAQ</li>
                <li className="hover:text-white transition cursor-pointer">Hubungi Kami</li>
                <li className="hover:text-white transition cursor-pointer">Kebijakan Privasi</li>
                <li className="hover:text-white transition cursor-pointer">Syarat & Ketentuan</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-zinc-800 mt-16 pt-8 text-center text-xs text-zinc-500">
            © 2026 MAU LAPOR - Dikelola oleh Pemerintah Kota Depok (cey)
          </div>
        </div>
      </footer>
    </div>
  );
}
