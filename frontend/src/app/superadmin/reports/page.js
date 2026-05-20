
'use client';

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import api from "../../../services/api";
import Link from "next/link";

export default function SuperAdminReports() {
  const router = useRouter();

  const [reports, setReports] = useState([]);
  const [filteredReports, setFilteredReports] = useState([]);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");

  // =========================
  // PROTECT ROLE
  // =========================
  useEffect(() => {
    const token = localStorage.getItem("token");
    const role = localStorage.getItem("role");

    if (!token) return router.push("/login");
    if (role !== "superadmin") return router.push("/dashboard");

    getReports();
  }, []);

  // =========================
  // GET ALL REPORTS
  // =========================
  const getReports = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await api.get("/reports", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = Array.isArray(res.data) ? res.data : [];
      setReports(data);
      setFilteredReports(data);
    } catch (err) {
      console.log(err);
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
  // DELETE REPORT
  // =========================
  const deleteReport = async (id) => {
    const confirmDelete = confirm("Hapus laporan ini?");
    if (!confirmDelete) return;

    const token = localStorage.getItem("token");

    await api.delete(`/reports/${id}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    getReports();
  };

  // =========================
  // UPDATE STATUS
  // =========================
  const updateStatus = async (id, status) => {
    const token = localStorage.getItem("token");

    await api.put(
      `/reports/${id}`,
      { status },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    getReports();
  };

  return (
    <div className="flex min-h-screen bg-[#fdf2f8]">

      {/* SIDEBAR */}
      <div className="w-72 bg-white border-r border-zinc-200 p-6 flex flex-col shadow-sm">
        <div className="mb-10">
          <h1 className="text-3xl font-bold tracking-tighter">
            MAU <span style={{ color: '#e83e7e' }}>LAPOR</span>
          </h1>
          <p className="text-zinc-500 text-sm mt-1">Super Admin</p>
        </div>

        <nav className="flex-1 space-y-1">
          <Link href="/superadmin" className="flex items-center gap-3 px-5 py-4 rounded-2xl hover:bg-zinc-100 transition text-zinc-700">
            Dashboard
          </Link>
          <Link href="/superadmin/reports" className="flex items-center gap-3 px-5 py-4 rounded-2xl bg-[#f0c6dc] text-zinc-700  font-medium">
            Semua Laporan
          </Link>
          <Link href="/superadmin/create-user" className="flex items-center gap-3 px-5 py-4 rounded-2xl hover:bg-zinc-100 transition text-zinc-700">
            Buat Akun
          </Link>
        </nav>

        <button
          onClick={() => {
            if (confirm("Yakin mau logout?")) {
              localStorage.clear();
              router.push("/login");
            }
          }}
          className="mt-auto text-red-600 hover:bg-red-50 transition py-4 rounded-2xl font-medium border border-red-200"
        >
          Logout
        </button>
      </div>

      {/* MAIN CONTENT */}
      <div className="flex-1 p-8">

        

        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-zinc-800">Daftar Laporan</h1>
            <p className="text-zinc-600 mt-1">Total: <span className="font-semibold text-zinc-800">{filteredReports.length}</span> laporan</p>
          </div>
        </div>

        {/* Search & Filter */}
        <div className="flex gap-4 mb-8">
          <input
            type="text"
            placeholder="Cari judul laporan..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 px-6 py-4 border border-pink-200 rounded-2xl focus:outline-none focus:border-pink-400"
          />
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-6 py-4 border border-zinc-200 rounded-2xl focus:outline-none focus:border-pink-400"
          >
            <option value="">Semua Status</option>
            <option value="pending">Pending</option>
            <option value="proses">Proses</option>
            <option value="selesai">Selesai</option>
            <option value="ditolak">Ditolak</option>
          </select>
        </div>

        {/* Reports Grid */}
        {filteredReports.length === 0 ? (
          <div className="bg-white rounded-3xl p-20 text-center shadow">
            <p className="text-6xl mb-4"></p>
            <p className="text-2xl font-medium">Tidak ada laporan ditemukan</p>
          </div>
        ) : (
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
                    <p>{r.location}</p>
                  </div>

                  <div className="mt-5">
                    <span className={`inline-block px-4 py-1.5  border-pink-600 rounded-2xl focus:outline-none focus:border-pink-900 text-xs font-medium rounded-full
                      ${r.status === 'selesai' ? 'bg-green-100 text-green-700' :
                        r.status === 'proses' ? 'bg-blue-100 text-blue-700' :
                        r.status === 'pending' ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'}`}>
                      {r.status}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-3 mt-6">
                    <select
                      value={r.status}
                      onChange={(e) => updateStatus(r.id, e.target.value)}
                      className="border border-zinc-300 px-4 py-3 rounded-2xl text-sm focus:outline-none focus:border-pink-400 bg-white"
                    >
                      <option value="pending">Pending</option>
                      <option value="proses">Proses</option>
                      <option value="selesai">Selesai</option>
                      <option value="ditolak">Ditolak</option>
                    </select>

                    <button
                      onClick={() => deleteReport(r.id)}
                      className="bg-red-100 hover:bg-red-200 text-red-600 px-5 py-3 rounded-2xl text-sm font-medium transition"
                    >
                      Hapus
                    </button>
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