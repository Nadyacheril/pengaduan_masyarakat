'use client';

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import api from "../../services/api";
import Link from "next/link";
import { useAuth } from "@/hooks/useAuth";
import { Menu, X } from "lucide-react";

export default function Dashboard() {
  useAuth("user");

  const router = useRouter();

  const [reports, setReports] = useState([]);
  const [userName, setUserName] = useState("");
  const [avatar, setAvatar] = useState("");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    proses: 0,
    selesai: 0,
    ditolak: 0,
  });

  const pink = '#e83e7e';

  const getMyReports = async (token) => {
    try {
      const res = await api.get("/reports/me", {
        headers: { Authorization: `Bearer ${token}` },
      });

      const data = Array.isArray(res.data) ? res.data : [];
      setReports(data);

      setStats({
        total: data.length,
        pending: data.filter((r) => r.status === "pending").length,
        proses: data.filter((r) => r.status === "proses").length,
        selesai: data.filter((r) => r.status === "selesai").length,
        ditolak: data.filter((r) => r.status === "ditolak").length,
      });
    } catch (err) {
      setReports([]);
    }
  };

  useEffect(() => {
    const token = localStorage.getItem("token");
    const name = localStorage.getItem("name");
    const email = localStorage.getItem("email");

    if (name) setUserName(name);
    else if (email) setUserName(email.split("@")[0]);

    if (!token) {
      router.push("/login");
      return;
    }

    const fetchUser = async () => {
      try {
        const res = await api.get("/users/profile", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setUserName(res.data.name);
        setAvatar(
          res.data.avatar
            ? `http://localhost:5000/uploads/${res.data.avatar}`
            : ""
        );
      } catch (err) {
        console.log("ERROR GET PROFILE:", err);
      }
    };

    fetchUser();
    getMyReports(token);
  }, []);

  const handleLogout = () => {
    const confirmLogout = confirm("Yakin mau logout?");
    if (!confirmLogout) return;

    localStorage.clear();
    alert("Logout berhasil");
    router.push("/");
  };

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
      
      {/* Hamburger Button */}
      <button
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        className="md:hidden fixed top-4 left-4 z-50 bg-white p-3 rounded-2xl shadow-lg border border-zinc-200"
      >
        {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
      </button>

      {/* SIDEBAR - Full Height sampai bawah */}
      <div className={`w-72 bg-white border-r border-zinc-200 p-6 flex flex-col shadow-sm 
        fixed md:static top-0 bottom-0 z-40 transition-transform duration-300
        ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}`}
      >
        <div className="mb-10">
          <h1 className="text-3xl font-bold tracking-tighter">
            MAU <span style={{ color: pink }}>LAPOR</span>
          </h1>
          <p className="text-zinc-500 text-sm mt-1">Dashboard Warga</p>
        </div>

        <nav className="flex-1 space-y-1">
          <Link 
            href="/dashboard" 
            className="flex items-center gap-3 px-5 py-4 rounded-2xl bg-[#f0c6dc] text-zinc-700"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Dashboard
          </Link>
          <Link 
            href="/reports" 
            className="flex items-center gap-3 px-5 py-4 rounded-2xl hover:bg-zinc-100 transition text-zinc-700"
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
          <Link 
            href="/profile" 
            className="flex items-center gap-3 px-5 py-4 rounded-2xl hover:bg-zinc-100 transition text-zinc-700"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Profile
          </Link>
        </nav>

        <button
          onClick={handleLogout}
          className="mt-auto text-red-600 hover:bg-red-100 transition py-4 rounded-2xl font-medium border border-red-500"
        >
          Logout
        </button>
      </div>

      {/* Overlay Mobile */}
      {isMobileMenuOpen && (
        <div 
          className="md:hidden fixed inset-0 bg-black/50 z-30"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* MAIN CONTENT */}
      <div className="flex-1 p-8 min-h-screen">
        {/* Header */}
        <div className="mb-10">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-zinc-800">
                Selamat Datang, {userName || "Warga"} 
              </h1>
            </div>

            <div className="flex items-center gap-4">
              {avatar ? (
                <img
                  src={avatar}
                  className="w-14 h-14 rounded-2xl object-cover shadow-md"
                  alt="avatar"
                />
              ) : (
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-pink-500 to-green-600 text-white flex items-center justify-center text-2xl font-bold shadow-md">
                  P
                </div>
              )}
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-pink-500 flex items-center justify-between text-sm">
            <div className="flex items-center gap-6 text-zinc-600">
              <div className="flex items-center gap-2">
                <span className="text-green-600">●</span>
                Sedang berjalan
              </div>
              <div className="flex items-center gap-2">
                <span className="text-pink-600">📍</span>
                Kota Depok
              </div>
            </div>

            <div className="text-zinc-500 text-sm">
              Terakhir login: {new Date().toLocaleDateString('id-ID')}
            </div>
          </div>
        </div>

        {/* Stats Cards & Konten Lainnya tetap sama */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-6 mb-10">
          <div className="bg-[#fce7f3] text-pink-700 p-6 rounded-3xl shadow">
            <p className="text-pink-500">Total Laporan</p>
            <p className="text-5xl font-bold mt-3 text-pink-900">{stats.total}</p>
          </div>

          <div className="bg-[#fce7f3] p-6 rounded-3xl shadow border-l-4 border-yellow-500">
            <p className="text-pink-500">Pending</p>
            <p className="text-5xl font-bold mt-3 text-pink-900">{stats.pending}</p>
          </div>

          <div className="bg-[#fce7f3] p-6 rounded-3xl shadow border-l-4 border-blue-500">
            <p className="text-pink-500">Diproses</p>
            <p className="text-5xl font-bold mt-3 text-pink-900">{stats.proses}</p>
          </div>

          <div className="bg-[#fce7f3] p-6 rounded-3xl shadow border-l-4 border-green-500">
            <p className="text-pink-500">Selesai</p>
            <p className="text-5xl font-bold mt-3 text-pink-900">{stats.selesai}</p>
          </div>

          <div className="bg-[#fce7f3] p-6 rounded-3xl shadow border-l-4 border-red-500">
            <p className="text-pink-500">Ditolak</p>
            <p className="text-5xl font-bold mt-3 text-pink-900">{stats.ditolak}</p>
          </div>
        </div>

        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-zinc-800">Laporan Saya Terbaru</h2>
          <Link
            href="/dashboard/create"
            className="bg-pink-300 hover:bg-pink-200 text-white px-6 py-3 rounded-2xl flex items-center gap-2 transition font-medium"
          >
            + Buat Laporan Baru
          </Link>
        </div>

        {reports.length === 0 ? (
          <div className="bg-white rounded-3xl p-20 text-center shadow">
            <p className="text-2xl font-medium">Belum ada laporan</p>
            <p className="text-zinc-500 mt-3">Ayo laporkan masalah di sekitarmu</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reports.map((r) => (
              <div key={r.id} className="bg-white rounded-3xl overflow-hidden shadow hover:shadow-xl transition-all">
                {r.image && (
                  <img
                    src={`http://localhost:5000/uploads/${r.image}`}
                    className="w-full h-52 object-cover"
                    alt={r.title}
                  />
                )}
                <div className="p-6">
                  <h3 className="font-semibold text-lg mb-2 line-clamp-2">{r.title}</h3>
                  <p className="text-zinc-600 line-clamp-3 text-sm mb-4">
                    : {r.description}
                  </p>
                  <div className="flex justify-between items-center">
                    <div className="text-xs text-zinc-500">{r.location}</div>
                    <span className={`text-xs px-4 py-2 rounded-full font-medium
                      ${r.status === 'selesai' ? 'bg-green-100 text-green-700' : 
                        r.status === 'proses' ? 'bg-blue-100 text-blue-700' :
                        r.status === 'pending' ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'}`}>
                      {r.status}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}