
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import dynamic from "next/dynamic";

import { ArrowLeft, Send } from "lucide-react";

import api from "../../../services/api";

import "leaflet/dist/leaflet.css";

// =========================
// DYNAMIC IMPORT LEAFLET
// =========================
const MapContainer = dynamic(
  () => import("react-leaflet").then((mod) => mod.MapContainer),
  { ssr: false }
);

const TileLayer = dynamic(
  () => import("react-leaflet").then((mod) => mod.TileLayer),
  { ssr: false }
);

const Marker = dynamic(
  () => import("react-leaflet").then((mod) => mod.Marker),
  { ssr: false }
);

const Popup = dynamic(
  () => import("react-leaflet").then((mod) => mod.Popup),
  { ssr: false }
);

// =========================
// MARKER COMPONENT
// =========================
function LocationMarker({
  position,
  setPosition,
  setLocation,
  setDistrict,
}) {

  const { useMapEvents } = require("react-leaflet");

  const L = require("leaflet");

  const customIcon = new L.Icon({
    iconUrl:
      "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",

    shadowUrl:
      "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",

    iconSize: [25, 41],
    iconAnchor: [12, 41],
  });

  function MapClickHandler() {

    useMapEvents({

      async click(e) {

        const lat = e.latlng.lat;
        const lng = e.latlng.lng;

        setPosition([lat, lng]);

        try {

          const res = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}`
          );

          const data = await res.json();

          if (data.display_name) {

            setLocation(data.display_name);

            const kecamatan =
              data.address?.suburb ||
              data.address?.city_district ||
              data.address?.town ||
              "";

            setDistrict(kecamatan);
          }

        } catch (err) {
          console.log(err);
        }
      },
    });

    return null;
  }

  return (
    <>
      <MapClickHandler />

      {position && (
        <Marker position={position} icon={customIcon}>
          <Popup>Lokasi dipilih</Popup>
        </Marker>
      )}
    </>
  );
}

// =========================
// PAGE
// =========================
export default function CreateReport() {

  const router = useRouter();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const [location, setLocation] = useState("");
  const [district, setDistrict] = useState("");

  const [categoryId, setCategoryId] = useState("");

  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);

  const [search, setSearch] = useState("");

  // default depok
  const [position, setPosition] = useState([
    -6.4025,
    106.7942,
  ]);

  // =========================
  // AUTO LOCATION
  // =========================
  useEffect(() => {

    navigator.geolocation.getCurrentPosition(
      (pos) => {

        const lat = pos.coords.latitude;
        const lng = pos.coords.longitude;

        setPosition([lat, lng]);

      },
      (err) => console.log(err)
    );

  }, []);

  // =========================
  // SEARCH LOCATION
  // =========================
  const searchLocation = async () => {

    if (!search) return;

    try {

      const res = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&q=${search}, Depok, Jawa Barat`
      );

      const data = await res.json();

      if (data.length > 0) {

        const lat = parseFloat(data[0].lat);
        const lng = parseFloat(data[0].lon);

        setPosition([lat, lng]);

        setLocation(data[0].display_name);

        // reverse geocoding
        const reverse = await fetch(
          `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}`
        );

        const reverseData = await reverse.json();

        const kecamatan =
          reverseData.address?.suburb ||
          reverseData.address?.city_district ||
          reverseData.address?.town ||
          "";

        setDistrict(kecamatan);
      }

    } catch (err) {
      console.log(err);
    }
  };

  // =========================
  // SUBMIT
  // =========================
  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      const formData = new FormData();

      formData.append("title", title);
      formData.append("description", description);

      formData.append("location", location);

      formData.append("district", district);

      formData.append("category_id", categoryId);

      formData.append("latitude", position[0]);
      formData.append("longitude", position[1]);

      if (image) {
        formData.append("image", image);
      }

      const token = localStorage.getItem("token");

      await api.post("/reports", formData, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      });

      alert("Laporan berhasil dibuat");

      router.push("/dashboard");

    } catch (err) {

      console.log(err);

      alert("Gagal membuat laporan");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#fff0f5] via-[#f8f4f9] to-[#f0f9f5]">

      {/* Navbar */}
      <nav className="fixed top-0 left-0 w-full bg-white/90 backdrop-blur-md z-50 border-b border-zinc-100">
        <div className="max-w-5xl mx-auto px-8 py-5 flex justify-between items-center">

          <Link
            href="/dashboard"
            className="text-3xl font-bold tracking-tighter"
            style={{ color: "#4caf7e" }}
          >
            MAU <span className="text-[#e83e7e]">LAPOR</span>
          </Link>

         
        </div>
      </nav>

      <div className="pt-28 pb-12 px-6">

        <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-xl overflow-hidden">

          {/* Header */}
          <div className="bg-gradient-to-r from-[#e83e7e] to-[#4caf7e] text-white px-10 py-12">

            <h1 className="text-4xl font-bold tracking-tight">
              Buat Laporan Baru
            </h1>

            <p className="mt-3 text-lg opacity-90">
              Suaramu akan didengar oleh pemerintah Kota Depok
            </p>
          </div>

          <div className="p-10 md:p-12">

            <form
              onSubmit={handleSubmit}
              className="space-y-8"
            >

              {/* TITLE */}
              <div>
                <label className="block text-sm font-medium text-zinc-700 mb-2">
                  Judul Laporan
                </label>

                <input
                  type="text"
                  placeholder="Contoh: Jalan berlubang di depan rumah"
                  className="w-full px-6 py-4 border border-zinc-200 rounded-2xl focus:outline-none focus:border-[#e83e7e] transition"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                />
              </div>

              {/* DESCRIPTION */}
              <div>
                <label className="block text-sm font-medium text-zinc-700 mb-2">
                  Deskripsi Masalah
                </label>

                <textarea
                  placeholder="Jelaskan secara detail masalah yang kamu temui..."
                  className="w-full px-6 py-4 border border-zinc-200 rounded-2xl focus:outline-none focus:border-[#e83e7e] transition min-h-[130px]"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                />
              </div>

              {/* CATEGORY */}
              <div>
                <label className="block text-sm font-medium text-zinc-700 mb-2">
                  Kategori
                </label>

                <select
                  className="w-full px-6 py-4 border border-zinc-200 rounded-2xl focus:outline-none focus:border-[#e83e7e] transition"
                  value={categoryId}
                  onChange={(e) => setCategoryId(e.target.value)}
                >
                  <option value="">Pilih Kategori</option>

                  <option value="1">Jalan Rusak</option>
                  <option value="2">Sampah</option>
                  <option value="3">Lampu Jalan</option>
                  <option value="4">Keamanan</option> 
                  <option value="5">Banjir</option>
                  <option value="6">Lalu Lintas</option>
                </select>
              </div>

              {/* SEARCH */}
              <div>

                <label className="block text-sm font-medium text-zinc-700 mb-2">
                  Cari Lokasi
                </label>

                <div className="flex gap-3">

                  <input
                    type="text"
                    placeholder="Cari nama jalan atau area..."
                    className="flex-1 px-6 py-4 border border-zinc-200 rounded-2xl focus:outline-none focus:border-[#e83e7e] transition"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />

                  <button
                    type="button"
                    onClick={searchLocation}
                    className="px-8 bg-zinc-900 text-white rounded-2xl hover:bg-black transition"
                  >
                    Cari
                  </button>

                </div>
              </div>

              {/* LOCATION */}
              <div>

                <label className="block text-sm font-medium text-zinc-700 mb-2">
                  Lokasi
                </label>

                <input
                  type="text"
                  className="w-full px-6 py-4 border border-zinc-200 rounded-2xl focus:outline-none focus:border-[#e83e7e] transition"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Alamat akan muncul otomatis"
                />
              </div>

              {/* MAP */}
              <div>

                <p className="font-medium mb-3 text-zinc-700">
                  📍 Klik di peta untuk memilih lokasi
                </p>

                <div className="rounded-3xl overflow-hidden border border-zinc-200 shadow relative z-0">
  <MapContainer
    center={position}
    zoom={13}
    style={{ height: "380px", width: "100%" }}
  >

                    <TileLayer
                      attribution="&copy; OpenStreetMap contributors"
                      url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    />

                    <LocationMarker
                      position={position}
                      setPosition={setPosition}
                      setLocation={setLocation}
                      setDistrict={setDistrict}
                    />

                  </MapContainer>

                </div>
              </div>

              {/* IMAGE */}
              <div>

                <label className="block text-sm font-medium text-zinc-700 mb-2">
                  Foto Bukti
                </label>

                <input
                  type="file"
                  className="w-full px-6 py-4 border border-zinc-200 rounded-2xl file:mr-5 file:py-3 file:px-6 file:rounded-xl file:border-0 file:bg-pink-50 file:text-pink-600"
                  onChange={(e) => {

                    const file = e.target.files[0];

                    setImage(file);

                    if (file) {
                      setPreview(
                        URL.createObjectURL(file)
                      );
                    }
                  }}
                />

                {preview && (
                  <img
                    src={preview}
                    alt="preview"
                    className="mt-4 w-full h-64 object-cover rounded-2xl border"
                  />
                )}
              </div>

              {/* BUTTON */}
              <button
                type="submit"
                className="w-full py-4 rounded-2xl text-white font-semibold text-lg flex items-center justify-center gap-3 hover:scale-[1.03] transition shadow-lg"
                style={{
                  background:
                    "linear-gradient(to right, #e83e7e, #4caf7e)",
                }}
              >
                Kirim Laporan
                <Send className="w-5 h-5" />
              </button>

            </form>

          </div>
        </div>
      </div>
    </div>
  );
}