
'use client';

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import api from "../../../../services/api";
import Link from "next/link";

import {Send, Trash2, Edit2 } from "lucide-react";
export default function AdminReportDetail() {

  const params = useParams();

  const [report, setReport] = useState({});
  const [comments, setComments] = useState([])
  const [message, setMessage] = useState("");
  const [replyMessage, setReplyMessage] = useState({});
  const [role, setRole] = useState("");
  const [assignedTeam, setAssignedTeam] = useState("");
const [dispatchTime, setDispatchTime] = useState("");
  const [dispatchNote, setDispatchNote] = useState("");
  const [rating, setRating] = useState(0);
  const [editingDispatch, setEditingDispatch] = useState(false);

useEffect(() => {
  setRole(localStorage.getItem("role"));
}, []);

  const submitRating = async (value) => {

  try {

    const token = localStorage.getItem("token");

    await api.put(
      `/reports/rating/${id}`,
      {
        rating: value
      },
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    setRating(value);

    getDetail();

  } catch (err) {
    console.log(err);
  }
};

const submitDispatch = async () => {
  try {
    const token = localStorage.getItem("token");

    await api.put(
      `/reports/dispatch/${params.id}`,
      {
        assigned_team: assignedTeam,
        dispatched_at: dispatchTime,
        dispatch_note: dispatchNote,
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    alert(
      editingDispatch
        ? "Informasi berhasil diupdate"
        : "Informasi berhasil dikirim"
    );

    setEditingDispatch(false);

    getDetail();

  } catch (err) {
    console.log(err);
  }
  };
  
  const editDispatch = () => {
  setAssignedTeam(report.assigned_team || "");
  setDispatchTime(
    report.dispatched_at
      ? report.dispatched_at.slice(0, 16)
      : ""
  );
  setDispatchNote(report.dispatch_note || "");

  setEditingDispatch(true);
  };
  
  const deleteDispatch = async () => {
  const confirmDelete = confirm("Hapus informasi penugasan?");
  if (!confirmDelete) return;

  try {
    const token = localStorage.getItem("token");

    await api.put(
      `/reports/dispatch/${params.id}`,
      {
        assigned_team: null,
        dispatched_at: null,
        dispatch_note: null,
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    alert("Informasi dihapus");

    setAssignedTeam("");
    setDispatchTime("");
    setDispatchNote("");

    getDetail();

  } catch (err) {
    console.log(err);
  }
  };
  
  
  const getDetail = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await api.get(`/reports/${params.id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setReport(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const deleteComment = async (id) => {
  const confirmDelete = confirm("Hapus komentar ini?");
  if (!confirmDelete) return;

  try {
    const token = localStorage.getItem("token");

    await api.delete(`/comments/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    });

    getComments();
  } catch (err) {
    console.log(err);
  }
};

  const getComments = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await api.get(`/comments/${params.id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setComments(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const submitComment = async () => {
  if (!message) return;

  try {
    const token = localStorage.getItem("token");

    await api.post(
      `/comments/${params.id}`,
      { message },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    setMessage("");
    getComments();

  } catch (err) {
    console.log(err);
  }
};

const submitReply = async (parentId) => {
  if (!replyMessage[parentId]) return;

  try {
    const token = localStorage.getItem("token");

    console.log("TOKEN:", token);

    const res = await api.post(
      `/comments/${params.id}`,
      {
        message: replyMessage[parentId],
        parent_id: parentId,
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    console.log("SUCCESS:", res.data);

    setReplyMessage({
      ...replyMessage,
      [parentId]: "",
    });

    getComments();

  } catch (err) {
    console.log("ERROR:", err.response?.data || err);
  }
};
  useEffect(() => {
    if (params.id) {
      getDetail();
      getComments();
    }
  }, [params.id]);

  const avatarUrl = (avatar) =>
    avatar ? `http://localhost:5000/uploads/${avatar}` : null;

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

      <div className="pt-28 pb-12 px-6 max-w-6xl mx-auto mt-5">
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden">

          {/* HEADER */}
          <div className="bg-gradient-to-r from-[#e83e7e] to-[#4caf7e] text-white px-10 py-12">
            <h1 className="text-4xl font-bold">{report.title}</h1>
            <p className="mt-3">{report.location}</p>
            <p className="text-sm opacity-75 mt-2">
               {report.created_at ? new Date(report.created_at).toLocaleString('id-ID') : '-'}
       </p>
          </div>

          <div className="p-10">
            <p className="text-zinc-700 text-2xl text-justify">{report.description}</p>
 <div className="mt-6 flex flex-wrap gap-6 text-sm">
               <p><span className="text-zinc-500">Pelapor:</span> {report.user_name}</p>
               
            </div>
            
          

            {/* {report.image && ( 
              

              
              <img
                src={`http://localhost:5000/uploads/${report.image}`}
                className="mt-6 w-full rounded-2xl"
              />
            )} */}


            {report.image && (
  <>
    <img
      src={`http://localhost:5000/uploads/${report.image}`}
      className="mt-6 max-w-sm w-full rounded-2xl object-cover"
                />
                
                {/* HASIL PENUGASAN */}
{report.assigned_team && (
  <div className="mt-10 bg-white border border-zinc-200 rounded-3xl p-6 shadow">

    <div className="flex justify-between items-start">

      <div>
        <h2 className="text-2xl font-bold mb-4">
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
        {report.rating && (
          <div className="mt-4">
            ⭐ Rating User: {report.rating}/5
          </div>
        )}
      </div>

      {(role === "admin" || role === "superadmin") && (
        <div className="flex gap-3">
  {/* Edit Button */}
  <button
    onClick={editDispatch}
    className="p-3.5 bg-gradient-to-br from-pink-400 to-green-400 text-white rounded-2xl hover:scale-105 active:scale-95 transition-all shadow-md"
    title="Edit Dispatch"
  >
    <Edit2 className="w-5 h-5" />
  </button>

  {/* Hapus Button */}
  <button
    onClick={deleteDispatch}
    className="p-3.5 bg-gradient-to-br from-red-500 to-rose-600 text-white rounded-2xl hover:scale-105 active:scale-95 transition-all shadow-md"
    title="Hapus Dispatch"
  >
    <Trash2 className="w-5 h-5" />
  </button>
</div>
      )}
    </div>
  </div>
)}

    {/* DISPATCH INFO */}
    {(role === "admin" || role === "superadmin") && (
      <div className="mt-10 bg-zinc-50 rounded-3xl p-6 border-zinc-200">

        <h2 className="text-2xl font-bold mb-6">
          Pengerahan Petugas
        </h2>

        {/* TEAM BUTTON */}
        <div className="flex gap-3 mb-5">

          {["Kelompok 1", "Kelompok 2", "Kelompok 3"].map((team) => (
            <button
              key={team}
              onClick={() => setAssignedTeam(team)}
              className={`px-5 py-3 rounded-2xl border-2 border-[#e83e7e]/30 focus:border-[#e83e7e] focus:ring-2 focus:ring-[#e83e7e]/20  transition
                ${
                  assignedTeam === team
                    ? "bg-pink-500 text-white border-pink-500"
                    : "bg-white"
                }
              `}
            >
              {team}
            </button>
          ))}

        </div>

        {/* WAKTU */}
        <input
          type="datetime-local"
          value={dispatchTime}
          onChange={(e) => setDispatchTime(e.target.value)}
          className="w-full border-2 border-[#e83e7e]/30 focus:border-[#e83e7e] focus:ring-2 focus:ring-[#e83e7e]/20  rounded-2xl px-5 py-4 mb-5"
        />

        {/* KETERANGAN */}
        <textarea
          value={dispatchNote}
          onChange={(e) => setDispatchNote(e.target.value)}
          placeholder="Keterangan pengerahan petugas..."
          className="w-full border-2 border-[#e83e7e]/30 focus:border-[#e83e7e] focus:ring-2 focus:ring-[#e83e7e]/20 rounded-2xl px-5 py-4 h-32 transition-all outline-none resize-y"
        />

        <button
          onClick={submitDispatch}
          className="mt-5 bg-[#efb1d1] hover:bg-[#e09dbf] hover:scale-105 active:scale-95 transition-all text-zinc-800 px-8 py-4 rounded-2xl"
        >
          Kirim Informasi <Send className="w-5 h-5 inline " />
        </button>

      </div>
    )}
  </>
            )}
            

            {/* COMMENTS */}
            
            <div className="mt-14">
              <h2 className="text-2xl font-bold mb-6">
                💬 Komentar ({comments.length})
              </h2>

              {/* INPUT */}
              <div className="flex gap-3 mb-10">
                <input
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="flex-1 px-6 py-4 border rounded-2xl border-pink-600"
                  placeholder="Tulis komentar..."
                />
                <button
                  onClick={submitComment}
                  className="px-8 bg-[#efb1d1] hover:bg-[#e09dbf] text-zinc-800  hover:scale-105 active:scale-95 transition-all rounded-2xl"
                >
                  Kirim <Send className="w-5 h-5 inline" />
                </button>

                
              </div>

             {/* LIST COMMENT */}
{comments.map((c) => (
  <div key={c.id} className="bg-zinc-50 rounded-2xl p-6 mb-6">

    {/* USER */}
    <div className="flex items-center gap-3">

      {c.user?.avatar ? (
        <img
          src={avatarUrl(c.user.avatar)}
          className="w-10 h-10 rounded-full object-cover"
        />
      ) : (
        <div className="w-10 h-10 rounded-full bg-pink-500 text-white flex items-center justify-center">
          {c.user?.name?.charAt(0)}
        </div>
      )}

      <div className="flex justify-between w-full items-center">
        <h3 className="font-semibold">{c.user?.name}</h3>

        <div className="flex items-center gap-3">

          <p className="text-xs text-zinc-400">
            {new Date(c.created_at).toLocaleString("id-ID")}
          </p>

          {/* 🔥 DELETE COMMENT */}
          {(role === "admin" || role === "superadmin") && (
            <button
              onClick={() => deleteComment(c.id)}
              className="text-red-500 hover:text-red-700"
            >
              <Trash2 className="w-5 h-5" />
            </button>
          )}

        </div>
      </div>
    </div>

    <p className="mt-2">{c.message}</p>

    {/* REPLY INPUT */}
   <div className="flex items-center gap-3 mt-4 w-full">
      <input
  value={replyMessage[c.id] || ""}
  onChange={(e) =>
    setReplyMessage({
      ...replyMessage,
      [c.id]: e.target.value,
    })
  }
  className="flex-1 min-w-0 px-4 py-3 border rounded-xl border-pink-300"
  placeholder="Balas komentar..."
/>
   <button
  type="button"
  onClick={() => {
    console.log("KEKLIK");
    submitReply(c.id);
  }}
  className="px-6 py-3 bg-[#efb1d1] hover:bg-[#e09dbf] hover:scale-105 active:scale-95 transition-all text-zinc-800 px-8 py-4 rounded-2xl"
>
  Reply
</button>
    </div>

    {/* REPLIES */}
    {c.replies?.length > 0 && (
      <div className="mt-6 ml-6 space-y-4 border-l-2 pl-6">

        {c.replies.map((r) => (
          <div key={r.id} className="bg-white p-4 rounded-2xl">

            <div className="flex items-center gap-3">

              {r.user?.avatar ? (
                <img
                  src={avatarUrl(r.user.avatar)}
                  className="w-8 h-8 rounded-full object-cover"
                />
              ) : (
                <div className="w-8 h-8 rounded-full bg-green-500 text-white flex items-center justify-center">
                  {r.user?.name?.charAt(0)}
                </div>
              )}

              <div className="flex justify-between w-full items-center">

                <h4 className="font-semibold">{r.user?.name}</h4>

                <div className="flex items-center gap-2">

                  <p className="text-xs text-zinc-400">
                    {new Date(r.created_at).toLocaleString("id-ID")}
                  </p>

                  {/* 🔥 DELETE REPLY */}
                  {(role === "admin" || role === "superadmin") && (
                    <button
                      onClick={() => deleteComment(r.id)}
                      className="text-red-500 hover:text-red-700 hover:scale-105 active:scale-95 transition-all"
                    >
                      <Trash2 className="w-6.6 h-6.6" />
                    </button>
                  )}

                </div>
              </div>

            </div>

            <p className="mt-2">{r.message}</p>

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
  );
}