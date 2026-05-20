
'use client';

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import api from "../../../services/api";
import Link from "next/link";
import { ArrowLeft, Send } from "lucide-react";

export default function ReportDetailPage() {
  const { id } = useParams();

  const [report, setReport] = useState({});
  const [comments, setComments] = useState([]);
const [rating, setRating] = useState(0);
  const [message, setMessage] = useState("");
  const [replyMessage, setReplyMessage] = useState("");
  const [replyId, setReplyId] = useState(null);
  

  const submitRating = async (value) => {
  try {
    const token = localStorage.getItem("token");

    await api.put(
      `/reports/rating/${id}`,
      {
        rating: value,
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    setRating(value);

    getDetail();

  } catch (err) {
    console.log(err);
  }
};

  const getDetail = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await api.get(`/reports/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setReport(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const getComments = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await api.get(`/comments/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setComments(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const submitComment = async (parentId = null) => {
    try {
      const token = localStorage.getItem("token");
      const text = parentId ? replyMessage : message;
      if (!text) return alert("Komentar kosong");

      await api.post(
        `/comments/${id}`,
        { message: text, parent_id: parentId },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setMessage("");
      setReplyMessage("");
      setReplyId(null);
      getComments();
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    if (id) {
      getDetail();
      getComments();
    }
  }, [id]);

  return (
    <div className="min-h-screen bg-[#fdf2f8]">

      {/* Navbar */}
      <nav className="fixed top-0 w-full bg-white/90 backdrop-blur-md z-50 border-b border-zinc-100">
        <div className="max-w-5xl mx-auto px-6 py-5 flex justify-between items-center">
          <Link href="/reports" className="text-3xl font-bold tracking-tighter pl-1" style={{ color: '#4caf7e' }}>
            MAU <span className="text-[#e83e7e]">LAPOR</span>
          </Link>
        
        </div>
      </nav>

      <div className="pt-28 pb-12 px-6 max-w-4xl mx-auto">
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden">

          {/* Header */}
          <div className="bg-gradient-to-r from-[#e83e7e] to-[#4caf7e] text-white px-8 py-12">
            <h1 className="text-4xl font-bold leading-tight">{report.title}</h1>
            <p className="mt-4 text-lg opacity-90">{report.location}</p>
            <p className="text-sm opacity-75 mt-2">
            {report.created_at ? new Date(report.created_at).toLocaleString('id-ID') : '-'}
            </p>
          </div>

          <div className="p-8 md:p-12">
<p><span className="text-zinc-500">Pelapor:</span> {report.user_name}</p>
            {/* Deskripsi */}
            <p className="text-zinc-700 text-[30px] leading-relaxed">
              {report.description}
            </p>

            {/* Foto Bukti */}
            {report.image && (
              <div className="mt-10">
                <img
                  src={`http://localhost:5000/uploads/${report.image}`}
                  alt="report"
                  className="w-800 h-100 object-cover rounded-2xl shadow-md"
                />
              </div>
            )}

            {/* INFO PENUGASAN */}
{/* PENUGASAN */}
{report.assigned_team && (
  <div className="mt-10 bg-zinc-50 rounded-3xl p-6">

    <h2 className="text-2xl font-bold mb-5">
      Informasi Penugasan
    </h2>

    <p>
      <span className="font-semibold">Tim:</span>{" "}
      {report.assigned_team}
    </p>

    <p className="mt-2">
      <span className="font-semibold">Waktu:</span>{" "}
      {new Date(report.dispatched_at).toLocaleString("id-ID")}
    </p>

    <p className="mt-2">
      <span className="font-semibold">Keterangan:</span>{" "}
      {report.dispatch_note}
    </p>

    {/* RATING */}
    <div className="mt-6">
      <h3 className="font-semibold mb-3">
        Beri Penilaian
      </h3>

      <div className="flex gap-2 text-3xl">

        {[1,2,3,4,5].map((star) => (
          <button
            key={star}
            onClick={() => submitRating(star)}
            className={
              star <= (report.rating || rating)
                ? "text-yellow-400"
                : "text-zinc-300"
            }
          >
            ★
          </button>
        ))}

      </div>
    </div>

  </div>
)}

            {/* Komentar Section */}
            <div className="mt-14">
              <h2 className="text-2xl font-bold mb-6">💬 Komentar ({comments.length})</h2>

              {/* Input Komentar */}
              <div className="flex gap-3 mb-10">
                <input
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tulis komentar..."
                  className="flex-1 px-6 py-4 border border-zinc-200 rounded-2xl focus:outline-none focus:border-pink-400 transition"
                />
                <button
                  onClick={() => submitComment()}
                  className="px-8 bg-[#e8b8d0] hover:bg-[#e8b8d0] rounded-2xl hover:scale-105 transition flex items-center gap-2 font-medium"
                >
                  Kirim <Send className="w-5 h-5" />
                </button>
              </div>

              {/* List Komentar */}
              <div className="space-y-8">
                {comments.length === 0 && (
                  <p className="text-center py-12 text-zinc-500">Belum ada komentar</p>
                )}

                {comments.map((c) => (
                  <div key={c.id} className="bg-zinc-50 rounded-2xl p-6">

                    <div className="flex justify-between items-start">
                      <div className="flex items-center gap-3">
                        {/* Avatar */}
                        {c.user?.avatar ? (
                          <img
                            src={c.user.avatar.startsWith("http") 
                              ? c.user.avatar 
                              : `http://localhost:5000/uploads/${c.user.avatar}`}
                            className="w-10 h-10 rounded-full object-cover border"
                            alt={c.user.name}
                          />
                        ) : (
                          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-pink-500 to-green-600 text-white flex items-center justify-center font-semibold">
                            {c.user?.name?.charAt(0) || "?"}
                          </div>
                        )}

                        <h3 className="font-semibold text-lg">{c.user?.name}</h3>
                      </div>

                      <p className="text-xs text-zinc-400">
                        {new Date(c.created_at).toLocaleString('id-ID')}
                      </p>
                    </div>

                    <p className="mt-3 text-zinc-700">{c.message}</p>

                    <button
                      onClick={() => setReplyId(replyId === c.id ? null : c.id)}
                      className="text-pink-600 text-sm mt-4 hover:underline"
                    >
                      Balas
                    </button>

                    {/* Reply Input */}
                    {replyId === c.id && (
                      <div className="flex gap-3 mt-5">
                        <input
                          value={replyMessage}
                          onChange={(e) => setReplyMessage(e.target.value)}
                          placeholder="Tulis balasan..."
                          className="flex-1 px-5 py-3 border border-zinc-200 rounded-2xl focus:outline-none focus:border-pink-400"
                        />
                        <button
                          onClick={() => submitComment(c.id)}
                          className="px-6 bg-[#e8b8d0] hover:bg-[#e4aac7] rounded-2xl transition"
                        >
                          Kirim
                        </button>
                      </div>
                    )}

                    {/* Replies */}
                    {c.replies?.length > 0 && (
                      <div className="ml-6 mt-6 space-y-4 border-l-2 border-zinc-200 pl-6">
                        {c.replies.map((r) => (
                          <div key={r.id} className="bg-white p-5 rounded-2xl shadow-sm">
                            <div className="flex items-center gap-3">
                              {r.user?.avatar ? (
                                <img
                                  src={r.user.avatar.startsWith("http") 
                                    ? r.user.avatar 
                                    : `http://localhost:5000/uploads/${r.user.avatar}`}
                                  className="w-8 h-8 rounded-full object-cover"
                                  alt={r.user.name}
                                />
                              ) : (
                                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-green-500 to-emerald-600 text-white flex items-center justify-center text-sm font-semibold">
                                  {r.user?.name?.charAt(0) || "?"}
                                </div>
                              )}
                              <h4 className="font-semibold">{r.user?.name}</h4>
                            </div>
                            <p className="mt-2 text-zinc-700">{r.message}</p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}