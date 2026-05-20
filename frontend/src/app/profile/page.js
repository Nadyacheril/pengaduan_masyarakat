
"use client";

import { useEffect, useState } from "react";
import api from "../../services/api";
import { useRouter } from "next/navigation";

export default function ProfilePage() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [avatar, setAvatar] = useState(null);
  const [preview, setPreview] = useState("");
  const [loading, setLoading] = useState(false);

  const pink = "#e83e7e";
  const green = "#4caf7e";

  // ======================
  // GET PROFILE (FIXED)
  // ======================
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem("token");

        const res = await api.get("/users/profile", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setName(res.data.name);
        setEmail(res.data.email);

        if (res.data.avatar) {
          setPreview(
            `http://localhost:5000/uploads/${res.data.avatar}`
          );
        }
      } catch (err) {
        console.log(err);
        alert("Gagal mengambil profile");
      }
    };

    fetchProfile();
  }, []);

  // ======================
  // UPDATE PROFILE (FIXED)
  // ======================
  const handleUpdate = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const token = localStorage.getItem("token");

      const formData = new FormData();
      formData.append("name", name);

      if (password.trim() !== "") {
        formData.append("password", password);
      }

      if (avatar) {
        formData.append("avatar", avatar);
      }

      await api.put("/users/profile", formData, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      });

      // ❌ HAPUS LOCALSTORAGE AVATAR (BIAR TIDAK BUG)
      localStorage.setItem("name", name);

      alert("Profile berhasil diupdate");

      setPassword("");

      // penting: balik ke dashboard biar refresh data
      router.push("/dashboard");
    } catch (err) {
      console.log(err);
      alert(err.response?.data?.message || "Gagal update profile");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#fdf2f8] p-6">

      <div className="max-w-2xl mx-auto bg-white rounded-3xl shadow-xl p-8">

        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold">Profile Saya</h1>
          <p className="text-zinc-500 mt-2">
            Kelola informasi akun kamu
          </p>
        </div>

        <form onSubmit={handleUpdate} className="space-y-6">

          {/* AVATAR */}
          <div className="flex flex-col items-center">

            {preview ? (
              <img
                src={preview}
                alt="avatar"
                className="w-36 h-36 rounded-full object-cover border-4 border-pink-200 shadow"
              />
            ) : (
              <div className="w-36 h-36 rounded-full bg-gradient-to-br from-pink-400 to-green-500 flex items-center justify-center text-white text-5xl font-bold shadow">
                {name ? name.charAt(0).toUpperCase() : "U"}
              </div>
            )}

            <label className="mt-5">

              <input
                type="file"
                hidden
                accept="image/*"
                onChange={(e) => {
                  const file = e.target.files[0];
                  if (!file) return;

                  setAvatar(file);
                  setPreview(URL.createObjectURL(file));
                }}
              />

              <div
                className="cursor-pointer px-5 py-3 rounded-2xl text-white font-medium shadow hover:scale-105 transition"
                style={{
                  background: `linear-gradient(to right, ${pink}, ${green})`,
                }}
              >
                Upload Foto
              </div>

            </label>

          </div>

          {/* NAMA */}
          <div>
            <label className="block mb-2 font-medium text-zinc-700">
              Nama
            </label>

            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full border border-zinc-200 p-4 rounded-2xl focus:outline-none focus:ring-2 focus:ring-pink-400"
              required
            />
          </div>

          {/* EMAIL */}
          <div>
            <label className="block mb-2 font-medium text-zinc-700">
              Email
            </label>

            <input
              type="email"
              value={email}
              disabled
              className="w-full border border-zinc-200 p-4 rounded-2xl bg-zinc-100 text-zinc-500"
            />
          </div>

          {/* PASSWORD */}
          <div>
            <label className="block mb-2 font-medium text-zinc-700">
              Password Baru
            </label>

            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border border-zinc-200 p-4 rounded-2xl focus:outline-none focus:ring-2 focus:ring-pink-400"
              placeholder="Kosongkan jika tidak ingin mengganti password"
            />
          </div>

          {/* BUTTON */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 rounded-2xl text-white font-semibold text-lg shadow-lg hover:scale-[1.02] transition disabled:opacity-70"
            style={{
              background: `linear-gradient(to right, ${pink}, ${green})`,
            }}
          >
            {loading ? "Menyimpan..." : "Simpan Perubahan"}
          </button>

        </form>

      </div>
    </div>
  );
}