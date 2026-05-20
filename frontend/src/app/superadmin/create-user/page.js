
'use client';

import { useState } from "react";
import api from "../../../services/api";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, UserPlus } from "lucide-react";

export default function CreateUser() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("user");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");

      await api.post(
        "/users",
        {
          name,
          email,
          password,
          role,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Akun berhasil dibuat");
      router.push("/superadmin");

    } catch (err) {
      console.log(err.response?.data || err.message);
      alert("Gagal membuat user");
    }
  };

  return (
    <div className="min-h-screen bg-[#fdf2f8]">

      {/* Navbar */}
        <nav className="fixed top-0 w-full bg-white/90 backdrop-blur-md z-50 border-b border-zinc-100">
  <div className="w-full px-8 py-5 flex justify-between items-center">
    <Link
      href="/superadmin"
      className="text-3xl font-bold tracking-tighter"
      style={{ color: '#4caf7e' }}
    >
      MAU <span className="text-[#e83e7e]">LAPOR</span>
    </Link>
  </div>
</nav>

      <div className="pt-28 pb-12 px-6 flex items-center justify-center min-h-screen">
        <div className="w-300 h-600">
          <div className="bg-white rounded-3xl shadow-xl p-10 border border-zinc-100">
            
            <div className="text-center mb-10">
              <div className="mx-auto w-16 h-16 bg-gradient-to-br from-pink-500 to-green-600 rounded-2xl flex items-center justify-center mb-4">
                <UserPlus className="w-8 h-8 text-white" />
              </div>
              <h1 className="text-3xl font-bold text-zinc-800">Buat Akun Baru</h1>
              <p className="text-zinc-600 mt-2">Tambahkan user / admin baru</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-zinc-700 mb-2">Nama Lengkap</label>
                <input
                  type="text"
                  placeholder="Nama Lengkap"
                  className="w-full px-6 py-4 border border-zinc-200 rounded-2xl focus:outline-none focus:border-pink-400 transition"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-zinc-700 mb-2">Email</label>
                <input
                  type="email"
                  placeholder="email@example.com"
                  className="w-full px-6 py-4 border border-zinc-200 rounded-2xl focus:outline-none focus:border-pink-400 transition"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-zinc-700 mb-2">Password</label>
                <input
                  type="password"
                  placeholder="••••••••"
                  className="w-full px-6 py-4 border border-zinc-200 rounded-2xl focus:outline-none focus:border-pink-400 transition"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-zinc-700 mb-2">Role</label>
                <select
                  className="w-full px-6 py-4 border border-zinc-200 rounded-2xl focus:outline-none focus:border-pink-400 transition bg-white"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                >
                  <option value="user">User (Masyarakat)</option>
                  <option value="admin">Admin</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full py-4 rounded-2xl text-white font-semibold text-lg flex items-center justify-center gap-3 hover:scale-[1.02] transition shadow-lg mt-4"
                style={{ background: `linear-gradient(to right, #e83e7e, #4caf7e)` }}
              >
                Buat Akun Baru
                <UserPlus className="w-5 h-5" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}