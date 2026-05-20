
'use client';

import { useEffect, useState } from "react";
import api from "../../services/api";
import Link from "next/link";
import { Menu, X } from "lucide-react";

export default function ReportsPage() {
  const [reports, setReports] = useState([]);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);   // ← Tambahan

  useEffect(() => {
    getReports();
  }, []);

  const getReports = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await api.get("/reports", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setReports(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  // Tutup menu otomatis saat resize ke desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div className="flex min-h-screen bg-[#fdf2f8]">

      {/* Hamburger Button - Hanya di HP */}
      <button
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        className="md:hidden fixed top-4 left-4 z-50 bg-white p-3 rounded-2xl shadow-lg border border-zinc-200"
      >
        {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
      </button>

      {/* SIDEBAR - Full height & Responsive */}
      <div className={`w-72 bg-white border-r border-zinc-200 p-6 flex flex-col shadow-sm 
        fixed md:static top-0 bottom-0 z-40 transition-transform duration-300
        ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}`}
      >
        <div className="mb-10">
          <h1 className="text-3xl font-bold tracking-tighter">
            MAU <span style={{ color: '#e83e7e' }}>LAPOR</span>
          </h1>
          <p className="text-zinc-500 text-sm mt-1">Dashboard Warga</p>
        </div>

        <nav className="flex-1 space-y-1">
          <Link 
            href="/dashboard" 
            className="flex items-center gap-3 px-5 py-4 rounded-2xl hover:bg-zinc-100 transition text-zinc-700"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Dashboard
          </Link>
          
          <Link 
            href="/reports" 
            className="flex items-center gap-3 px-5 py-4 rounded-2xl bg-[#f0c6dc] text-zinc-700 font-medium"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Daftar Laporan
          </Link>

          <Link 
            href="/dashboard/create" 
            className="flex items-center gap-3 px-5 py-4 rounded-2xl hover:bg-zinc-100 transition text-zinc-700"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Buat Laporan Baru
          </Link>
        </nav>

        <button
          onClick={() => {
            if (confirm("Yakin mau logout?")) {
              localStorage.clear();
              window.location.href = "/";
            }
          }}
          className="mt-auto text-red-600 hover:bg-red-50 transition py-4 rounded-2xl font-medium border border-red-200"
        >
          Logout
        </button>
      </div>

      {/* Overlay untuk Mobile */}
      {isMobileMenuOpen && (
        <div
          className="md:hidden fixed inset-0 bg-black/50 z-30"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* MAIN CONTENT */}
      <div className="flex-1 p-8 min-h-screen">

        {/* Header */}
        <div className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-3xl font-bold text-zinc-800">Daftar Laporan</h1>
            <p className="text-zinc-500 mt-2">Daftar semua pengaduan yang telah dibuat</p>
          </div>
        </div>

        {/* Laporan Cards */}
        {reports.length === 0 ? (
          <div className="bg-white rounded-3xl p-20 text-center shadow">
            <p className="text-xl font-medium">Belum ada laporan</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reports.map((r) => (
              <div
                key={r.id}
                className="bg-white rounded-3xl overflow-hidden shadow hover:shadow-xl transition-all border border-zinc-100"
              >
                {r.image && (
                  <img
                    src={`http://localhost:5000/uploads/${r.image}`}
                    className="w-full h-52 object-cover"
                    alt={r.title}
                  />
                )}

                <div className="p-6">
                  <div className="flex justify-between items-start mb-3">
                    <h2 className="font-semibold text-lg leading-tight line-clamp-2">
                      {r.title}
                    </h2>
                    <span className={`text-xs px-3 py-1 rounded-full font-medium
                      ${r.status === 'selesai' ? 'bg-green-100 text-green-700' :
                        r.status === 'proses' ? 'bg-blue-100 text-blue-700' :
                        r.status === 'pending' ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'}`}>
                      {r.status || "Pending"}
                    </span>
                  </div>

                  <p className="text-zinc-600 text-sm line-clamp-3 mb-4">
                    : {r.description}
                  </p>

                  <div className="space-y-1 text-xs text-zinc-500">
                    <p>{r.user_name}</p>
                    <p>{r.location}</p>
                    <p>{new Date(r.created_at).toLocaleString('id-ID')}</p>
                  </div>

                  <Link
                    href={`/reports/${r.id}`}
                    className="inline-block mt-5 text-pink-600 hover:text-pink-700 font-medium text-sm"
                  >
                    Lihat Detail →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}