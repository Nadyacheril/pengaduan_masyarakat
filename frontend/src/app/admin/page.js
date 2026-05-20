
'use client';

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import api from "../../services/api";
import Link from "next/link";
import { useAuth } from "@/hooks/useAuth";
import { Bell, Trash2 } from "lucide-react";

export default function AdminDashboard() {
    useAuth("admin");

  const router = useRouter();

  const [reports, setReports] = useState([]);
  const [filteredReports, setFilteredReports] = useState([]);
  const [userEmail, setUserEmail] = useState("");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");


  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    proses: 0,
    selesai: 0,
    ditolak: 0,
  });





  const getReports = async () => {
    try {
      const token = localStorage.getItem("token");
      const role = localStorage.getItem("role");
      const email = localStorage.getItem("email");
      
      setUserEmail(email);

      if (role !== "admin") {
        router.replace("/dashboard");
      }

      const res = await api.get("/reports", {
        headers: { Authorization: `Bearer ${token}` },
      });

      const data = Array.isArray(res.data) ? res.data : [];

      setReports(data);
      setFilteredReports(data);

      setStats({
        total: data.length,
        pending: data.filter((r) => r.status === "pending").length,
        proses: data.filter((r) => r.status === "proses").length,
        selesai: data.filter((r) => r.status === "selesai").length,
        ditolak: data.filter((r) => r.status === "ditolak").length,
      });
    } catch (err) {
      console.log("ERROR ADMIN:", err.response?.data || err.message);
    }
  };

  useEffect(() => {
    let data = [...reports];

    if (search) {
      data = data.filter((r) =>
        r.title.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (statusFilter) {
      data = data.filter((r) => r.status === statusFilter);
    }

    setFilteredReports(data);
  }, [search, statusFilter, reports]);

  const updateStatus = async (id, status) => {
    try {
      const token = localStorage.getItem("token");
      await api.put(`/reports/${id}`, { status }, {
        headers: { Authorization: `Bearer ${token}` },
      });
      getReports();
      
    } catch (err) {
      console.log(err);
    }
  };

  const deleteReport = async (id) => {
    const confirmDelete = confirm("Yakin hapus laporan?");
    if (!confirmDelete) return;

    try {
      const token = localStorage.getItem("token");
      await api.delete(`/reports/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      getReports();
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    getReports();
    
  }, []);

  return (
    <div className="flex min-h-screen bg-[#fdf2f8]">

      {/* SIDEBAR */}
      <div className="w-72 bg-white border-r border-zinc-200 p-6 flex flex-col shadow-sm">
        <div className="mb-10">
          <h1 className="text-3xl font-bold tracking-tighter">
            MAU <span style={{ color: '#e83e7e' }}>LAPOR</span>
          </h1>
          <p className="text-zinc-500 text-sm mt-1">Seorang Admin</p>
        </div>

        <nav className="flex-1 space-y-1">
          <Link href="/admin" className="flex items-center gap-3 px-5 py-4 rounded-2xl bg-[#f0c6dc] text-zinc-700 font-medium">
            Dashboard
          </Link>
          <Link href="/admin/reports" className="flex items-center gap-3 px-5 py-4 rounded-2xl hover:bg-zinc-100 transition text-zinc-700">
            Kelola Laporan
          </Link>
        </nav>

        <button
          onClick={() => {
            if (confirm("Yakin mau logout?")) {
              localStorage.clear();
              router.push("/");
            }
          }}
          className="mt-auto text-red-600 hover:bg-red-100 transition py-4 rounded-2xl font-medium border border-red-500"
        >
          Logout
        </button>
      </div>

      {/* MAIN CONTENT */}
      <div className="flex-1 p-8">

        {/* Header dengan Profile */}
        <div className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-3xl font-bold text-zinc-800">
              Selamat Datang {userEmail || "Admin"} 
            </h1>
            <p className="text-zinc-600 mt-2">Kelola semua laporan masyarakat</p>
          </div>

          {/* Buletan Profile */}
          {/* Profile */}
<div className="flex items-center gap-4 relative">

 

  <div className="text-right">
   
  </div>
            <div className="text-right">
              <p className="font-semibold">Admin</p>
              <p className="text-sm text-zinc-500">{userEmail}</p>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-pink-500 to-green-600 text-white flex items-center justify-center text-2xl font-bold shadow-md">
              A
            </div>
          </div>
        </div>

        {/* Stats */}
               <div className="grid grid-cols-2 md:grid-cols-5 gap-6 mb-10">
          <div className="bg-[#fce7f3] text-pink-700  p-6 rounded-3xl shadow">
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

        {/* Search & Filter */}
        <div className="flex gap-4 mb-8">
          <input
            type="text"
            placeholder="Cari judul laporan..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 px-6 py-4 border border-pink-200 rounded-2xl focus:outline-none focus:border-pink-300"
          />
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-6 py-4 border border-zinc-200 rounded-2xl focus:outline-none focus:border-pink-300"
          >
            <option value="">Semua Status</option>
            <option value="pending">Pending</option>
            <option value="proses">Proses</option>
            <option value="selesai">Selesai</option>
            <option value="ditolak">Ditolak</option>
          </select>
        </div>

        {/* Reports Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredReports.map((r) => (
            <div
              key={r.id}
              className="bg-white rounded-3xl overflow-hidden shadow hover:shadow-xl transition-all border border-zinc-100"
            >
              {r.image && (
                <img
                  src={`http://localhost:5000/uploads/${r.image}`}
                  alt="report"
                  className="w-full h-52 object-cover"
                />
              )}

              <div className="p-6">
                <h2 className="font-semibold text-lg line-clamp-2 mb-2">{r.title}</h2>
                <p className="text-zinc-600 text-sm line-clamp-3 mb-4"> : {r.description}</p>

                <div className="text-xs text-zinc-500 space-y-1">
                  <p>{r.user_name}</p>
                  <p>{r.location}</p>
                </div>

                <div className="mt-4">
                  <span className={`inline-block px-4 py-1.5 text-xs font-medium rounded-full
                    ${r.status === 'selesai' ? 'bg-green-100 text-green-700' :
                      r.status === 'proses' ? 'bg-blue-100 text-blue-700' :
                      r.status === 'pending' ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'}`}>
                    {r.status}
                  </span>
                </div>

                {/* Teks Link Lihat Detail */}
                <Link
                  href={`/admin/reports/${r.id}`}
                  className="inline-block mt-5 text-pink-600 hover:text-pink-700 font-medium text-sm"
                >
                  Lihat Detail →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}