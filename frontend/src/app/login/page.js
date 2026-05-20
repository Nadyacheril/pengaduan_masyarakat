
'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, ArrowLeft } from 'lucide-react';
import Link from "next/link";
import { useRouter } from "next/navigation";
import api from "../../services/api";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const pink = '#e83e7e';
  const green = '#4caf7e';

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await api.post("/auth/login", {
        email,
        password,
      });

      console.log(res.data.user);

localStorage.setItem("token", res.data.token);

localStorage.setItem("role", res.data.user.role);

localStorage.setItem("email", res.data.user.email);

localStorage.setItem("name", res.data.user.name);

localStorage.setItem(
  "avatar",
  res.data.user.avatar
    ? `http://localhost:5000/uploads/${res.data.user.avatar}`
    : ""
);

      alert("Login berhasil");

      // Redirect sesuai role (logic kamu tetap)
      if (res.data.user.role === "superadmin") {
        router.push("/superadmin");
      } else if (res.data.user.role === "admin") {
        router.push("/admin");
      } else {
        router.push("/dashboard");
      }

    } catch (err) {
      console.log("ERROR LOGIN:", err.response?.data || err.message);
      alert(err.response?.data?.message || "Login gagal");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#fff0f5] via-[#f8f4f9] to-[#f0e3e8] font-sans overflow-hidden">
      {/* Navbar */}
       <nav className="fixed top-0 w-full bg-white/90 backdrop-blur-md z-50 border-b border-zinc-100">
  <div className="w-full px-8 py-5 flex justify-between items-center">
    <Link
      href="/"
      className="text-3xl font-bold tracking-tighter"
      style={{ color: '#4caf7e' }}
    >
      MAU <span className="text-[#e83e7e]">LAPOR</span>
    </Link>
  </div>
</nav>

      <div className="pt-32 pb-20 px-6 flex items-center justify-center min-h-screen">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-lg"
        >
          <div className="bg-white rounded-3xl shadow-2xl p-10 md:p-12 border border-zinc-100">
            <div className="text-center mb-10">
              <h1 className="text-4xl font-bold tracking-tight mb-2">LOGIN</h1>
              <p className="text-zinc-600">Mari masuk, kirim suara mu di sini.</p>
            </div>

            <form onSubmit={handleLogin} className="space-y-7">
              <div>
                <label className="block text-sm font-medium text-zinc-700 mb-2">Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-6 py-4 border border-zinc-200 rounded-2xl focus:outline-none focus:border-pink-400 focus:ring-1 focus:ring-pink-400 transition"
                  placeholder="nama@email.com"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-zinc-700 mb-2">Password</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-6 py-4 border border-zinc-200 rounded-2xl focus:outline-none focus:border-pink-400 focus:ring-1 focus:ring-pink-400 transition"
                  placeholder="••••••••"
                  required
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-4 rounded-2xl text-white font-semibold text-lg flex items-center justify-center gap-3 hover:scale-[1.03] transition shadow-lg disabled:opacity-70"
                style={{ background: `linear-gradient(to right, ${pink}, ${green})` }}
              >
                {loading ? "Sedang Masuk..." : "Login"}
                <Send className="w-5 h-5" />
              </button>
            </form>

            <p className="text-center mt-8 text-zinc-600">
              Belum punya akun?{' '}
              <Link href="/register" className="font-semibold hover:underline" style={{ color: pink }}>
                Daftar Sekarang
              </Link>
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}