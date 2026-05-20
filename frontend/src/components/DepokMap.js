'use client';

import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { useEffect } from 'react';

// Fix marker icon Leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const kecamatan = [
  { name: "Beji", lat: -6.38, lng: 106.82 },
  { name: "Pancoran Mas", lat: -6.39, lng: 106.80 },
  { name: "Cimanggis", lat: -6.42, lng: 106.85 },
  { name: "Cinere", lat: -6.33, lng: 106.78 },
  { name: "Cipayung", lat: -6.45, lng: 106.88 },
  { name: "Sukmajaya", lat: -6.40, lng: 106.87 },
  { name: "Sawangan", lat: -6.41, lng: 106.75 },
  { name: "Bojongsari", lat: -6.43, lng: 106.73 },
  { name: "Limo", lat: -6.36, lng: 106.75 },
];

export default function DepokMap() {
  return (
    <MapContainer 
      center={[-6.40, 106.82]} 
      zoom={12} 
      style={{ height: '100%', width: '100%' }}
      className="rounded-3xl"
    >
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution='&copy; OpenStreetMap'
      />
      {kecamatan.map((kec, i) => (
        <Marker key={i} position={[kec.lat, kec.lng]}>
          <Popup>
            <strong>{kec.name}</strong><br />
            Lihat laporan di kecamatan ini
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}