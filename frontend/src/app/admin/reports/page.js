
'use client';

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import api from "../../../services/api";
import Link from "next/link";
import { useAuth } from "@/hooks/useAuth";

export default function AdminReportsPage() {

  const router = useRouter();

  const [reports, setReports] = useState([]);
  const [filteredReports, setFilteredReports] = useState([]);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");

  // =========================
  // GET REPORTS
  // =========================
  const getReports = async () => {
    try {
      const token = localStorage.getItem("token");
      const role = localStorage.getItem("role");

      if (role !== "admin") {
        router.push("/dashboard");
        return;
      }

      const res = await api.get("/reports", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = Array.isArray(res.data) ? res.data : [];

      setReports(data);
      setFilteredReports(data);

    } catch (err) {
      console.log("ERROR:", err.response?.data || err.message);
    }
  };

  // =========================
  // FILTER + SEARCH
  // =========================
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

  // =========================
  // UPDATE STATUS
  // =========================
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

  // =========================
  // DELETE REPORT
  // =========================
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

  // =========================
  // LOAD
  // =========================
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
          <Link href="/admin" className="flex items-center gap-3 px-5 py-4 rounded-2xl hover:bg-zinc-100 transition text-zinc-700">
            Dashboard
          </Link>
          <Link href="/admin/reports" className="flex items-center gap-3 px-5 py-4 rounded-2xl bg-[#f0c6dc] text-zinc-700  font-medium">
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

        {/* Header */}
        <div className="mb-10">
          <h1 className="text-3xl font-bold text-zinc-800">Kelola Laporan</h1>
         
          <p className="text-zinc-600 mt-2">Total: <span className="font-semibold text-zinc-800">{filteredReports.length}</span> laporan</p>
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
            className="px-6 py-4 border border-pink-200 rounded-2xl focus:outline-none focus:border-pink-300"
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
                <p className="text-zinc-600 text-sm line-clamp-3 mb-4">{r.description}</p>

                <div className="text-xs text-zinc-500 space-y-1">
                  <p>{r.user_name}</p>
                  <p>{r.user_email}</p>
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

                {/* Action Buttons */}
                <div className="flex flex-wrap gap-3 mt-6">
                  <select
                    value={r.status}
                    onChange={(e) => updateStatus(r.id, e.target.value)}
                    className="border border-zinc-300 px-4 py-2.5 rounded-2xl text-sm focus:outline-none focus:border-pink-400"
                  >
                    <option value="pending">Pending</option>
                    <option value="proses">Proses</option>
                    <option value="selesai">Selesai</option>
                    <option value="ditolak">Ditolak</option>
                  </select>

                  <button
                    onClick={() => deleteReport(r.id)}
                    className="bg-red-100 text-red-600 px-5 py-2.5 rounded-2xl text-sm font-medium hover:bg-red-200 transition"
                  >
                    Hapus
                  </button>

                  <Link
                    href={`/admin/reports/${r.id}`}
                    className="flex-1 bg-[#f0c6dc] text-zinc-800 text-center py-2.5 rounded-2xl text-sm font-medium hover:bg-[#ecb7d3] transition"
                  >
                    Lihat Detail
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}