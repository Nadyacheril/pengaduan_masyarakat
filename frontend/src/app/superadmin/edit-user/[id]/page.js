'use client';

import { useEffect, useState } from "react";
import api from "../../../../services/api";
import { useRouter, useParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Save } from "lucide-react";

export default function EditUser() {
  const { id } = useParams();
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("user");

  useEffect(() => {
    const fetchUser = async () => {
      const res = await api.get(`/users`);
      const user = res.data.find((u) => u.id == id);

      if (user) {
        setName(user.name);
        setEmail(user.email);
        setRole(user.role);
      }
    };

    fetchUser();
  }, [id]);

  const handleUpdate = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem("token");

    await api.put(`/users/${id}`, {
      name,
      email,
      role,
    }, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    alert("User berhasil diupdate");
    router.push("/superadmin");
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

      <div className="pt-50 pb-12 px-6 flex items-center justify-center min-h-screen">
        <div className="w-300 h-600">
          <div className="bg-white rounded-3xl shadow-xl p-10 border border-zinc-100">
            
            <div className="text-center mb-10">
              <h1 className="text-3xl font-bold text-zinc-800">Edit Akun</h1>
              <p className="text-zinc-600 mt-2">Update data pengguna</p>
            </div>

            <form onSubmit={handleUpdate} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-zinc-700 mb-2">Nama Lengkap</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-6 py-4 border border-zinc-200 rounded-2xl focus:outline-none focus:border-pink-400 transition"
                  placeholder="Nama Lengkap"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-zinc-700 mb-2">Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-6 py-4 border border-zinc-200 rounded-2xl focus:outline-none focus:border-pink-400 transition"
                  placeholder="email@example.com"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-zinc-700 mb-2">Role</label>
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="w-full px-6 py-4 border border-zinc-200 rounded-2xl focus:outline-none focus:border-pink-400 transition bg-white"
                >
                  <option value="user">User (Masyarakat)</option>
                  <option value="admin">Admin</option>
                  <option value="superadmin">Super Admin</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full py-4 rounded-2xl text-white font-semibold text-lg flex items-center justify-center gap-3 hover:scale-[1.02] transition shadow-lg mt-6"
                style={{ background: `linear-gradient(to right, #e83e7e, #4caf7e)` }}
              >
                Simpan Perubahan
                <Save className="w-5 h-5" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}