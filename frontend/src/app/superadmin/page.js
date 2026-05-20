
'use client';

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import api from "../../services/api";
import Link from "next/link";
import { useAuth } from "@/hooks/useAuth";
import { Bell, Trash2, Edit2 } from "lucide-react";

export default function SuperAdminDashboard() {
  useAuth("superadmin");
  const router = useRouter();

  const [reports, setReports] = useState([]);
  const [users, setUsers] = useState([]);
  const [userEmail, setUserEmail] = useState("");
  const [notifications, setNotifications] = useState([]);
const [showNotif, setShowNotif] = useState(false);

  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    proses: 0,
    selesai: 0,
    ditolak: 0,
  });

  // =========================
  // PROTECT ROLE
  // =========================
  useEffect(() => {
    const token = localStorage.getItem("token");
    const role = localStorage.getItem("role");
    const email = localStorage.getItem("email");

    setUserEmail(email);

    if (!token) {
      router.push("/login");
      return;
    }

    if (role !== "superadmin") {
      router.push("/dashboard");
      return;
    }

    getReports(token);
    getUsers(token);
     
  }, []);

  const getReports = async (token) => {
    const res = await api.get("/reports", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const data = Array.isArray(res.data) ? res.data : [];

    setReports(data);

    setStats({
      total: data.length,
      pending: data.filter(r => r.status === "pending").length,
      proses: data.filter(r => r.status === "proses").length,
      selesai: data.filter(r => r.status === "selesai").length,
      ditolak: data.filter(r => r.status === "ditolak").length,
    });
  };

  // =========================
  // GET USERS
  // =========================
  const getUsers = async (token) => {
    const res = await api.get("/users", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    setUsers(res.data || []);
  };

  // =========================
  // DELETE USER
  // =========================
  const deleteUser = async (id) => {
    const confirmDelete = confirm("Hapus user ini?");
    if (!confirmDelete) return;

    const token = localStorage.getItem("token");

    await api.delete(`/users/${id}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    getUsers(token);
  };

  // =========================
  // LOGOUT
  // =========================
  const logout = () => {
    const confirmLogout = confirm("Yakin mau logout?");
    if (!confirmLogout) return;

    localStorage.clear();
    alert("Logout berhasil");
    router.push("/login");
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
          <Link href="/superadmin" className="flex items-center gap-3 px-5 py-4 rounded-2xl bg-[#f0c6dc] text-zinc-700 font-medium">
            Dashboard
          </Link>
          <Link href="/superadmin/reports" className="flex items-center gap-3 px-5 py-4 rounded-2xl hover:bg-zinc-100 transition text-zinc-700">
            Semua Laporan
          </Link>
          <Link href="/superadmin/create-user" className="flex items-center gap-3 px-5 py-4 rounded-2xl hover:bg-zinc-100 transition text-zinc-700">
            Buat Akun
          </Link>
        </nav>

        <button
          onClick={logout}
          className="mt-auto text-red-600 hover:bg-red-50 transition py-4 rounded-2xl font-medium border border-red-200"
        >
          Logout
        </button>
      </div>

      {/* MAIN CONTENT */}
      <div className="flex-1 p-8">

        {/* Header */}
        <div className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-3xl font-bold text-zinc-800">
              Selamat Datang, Super Admin
            </h1>
           
          </div>

          {/* Profile Bulatan */}
          <div className="flex items-center gap-4 relative">


            <div className="text-right">
              <p className="font-semibold">Super Admin</p>
              <p className="text-sm text-zinc-500">{userEmail}</p>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-pink-500 to-green-600 text-white flex items-center justify-center text-2xl font-bold shadow-md">
              S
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

        {/* Users Section */}
        <h2 className="text-2xl font-bold mb-6"> Daftar Pengguna</h2>
        <div className="grid grid-cols-1 md:grid-cols-1 gap-6 mb-12">
          {users.map((u) => (
            <div key={u.id} className="bg-white rounded-3xl p-6 shadow hover:shadow-xl transition-all border border-zinc-100 flex justify-between items-center">
              <div>
                
                <p className="font-semibold text-lg">{u.email}</p>
               
                <p className="font-sm text-pink-800 text-1xl">{u.name}</p>
                <p className="text-sm text-green-800 capitalize">{u.role}</p>
              </div>
             <div className="flex gap-3">

  {/* Button Edit */}
  <button
    onClick={() => router.push(`/superadmin/edit-user/${u.id}`)}
    className="p-3.5 bg-gradient-to-br from-pink-400 to-green-300 text-white rounded-2xl hover:scale-105 active:scale-95 transition-all shadow-md"
    title="Edit User"
  >
    <Edit2 className="w-5 h-5" />
  </button>

  {/* Button Hapus */}
  <button
    onClick={() => deleteUser(u.id)}
    className="p-3.5 bg-gradient-to-br from-red-400 to-rose-600 text-white  rounded-2xl hover:scale-105 active:scale-95 transition-all shadow-md"
    title="Hapus User"
  >
    <Trash2 className="w-5 h-5" />
  </button>

</div>
            </div>
          ))}
        </div>

        {/* Reports Section */}
        <h2 className="text-2xl font-bold mb-6">Semua Laporan</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reports.map((r) => (
            <div key={r.id} className="bg-white rounded-3xl overflow-hidden shadow hover:shadow-xl transition-all border border-zinc-100">
              {r.image && (
                <img
                  src={`http://localhost:5000/uploads/${r.image}`}
                  alt="report"
                  className="w-full h-52 object-cover"
                />
              )}
              <div className="p-6">
                <h3 className="font-semibold text-lg line-clamp-2">{r.title}</h3>
                <p className="text-zinc-600 text-sm line-clamp-3 mt-2">: {r.description}</p>
                
                <div className="mt-4 text-xs text-zinc-500 space-y-1">
                  <p>{r.user_name}</p>
                  <p>{r.location}</p>
                </div>

                <div className="mt-5">
                  <span className={`inline-block px-4 py-1.5 text-xs font-medium rounded-full
                    ${r.status === 'selesai' ? 'bg-green-100 text-green-700' :
                      r.status === 'proses' ? 'bg-blue-100 text-blue-700' :
                      r.status === 'pending' ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'}`}>
                    {r.status}
                  </span>
                </div>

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