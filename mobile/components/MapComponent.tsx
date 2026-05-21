import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Platform, Text } from 'react-native';

interface MapComponentProps {
  latitude: number;
  longitude: number;
  onLocationSelect?: (lat: number, lng: number) => void;
  interactive?: boolean;
}

let MapView: any = null;
let Marker: any = null;

if (Platform.OS !== 'web') {
  try {
    MapView = require('react-native-maps').default;
    Marker = require('react-native-maps').Marker;
  } catch (e) {
    console.warn('react-native-maps could not be loaded on this platform:', e);
  }
}

export default function MapComponent({
  latitude,
  longitude,
  onLocationSelect,
  interactive = true,
}: MapComponentProps) {
  const iframeRef = useRef<any>(null);

  // Sync coords to Web Leaflet Map
  useEffect(() => {
    if (Platform.OS === 'web' && iframeRef.current) {
      iframeRef.current.contentWindow?.postMessage(
        { type: 'UPDATE_MARKER', lat: latitude, lng: longitude },
        '*'
      );
    }
  }, [latitude, longitude]);

  // Handle postMessage click from Web Map
  useEffect(() => {
    if (Platform.OS === 'web') {
      const handleWebMessage = (e: MessageEvent) => {
        if (e.data && e.data.type === 'MAP_CLICK' && onLocationSelect && interactive) {
          onLocationSelect(e.data.lat, e.data.lng);
        }
      };
      window.addEventListener('message', handleWebMessage);
      return () => window.removeEventListener('message', handleWebMessage);
    }
  }, [onLocationSelect, interactive]);

  const handleMobileMapPress = (e: any) => {
    if (onLocationSelect && interactive && e.nativeEvent?.coordinate) {
      const { latitude: lat, longitude: lng } = e.nativeEvent.coordinate;
      onLocationSelect(lat, lng);
    }
  };

  // WEB RENDERING (LEAFLET IFRAME)
  if (Platform.OS === 'web') {
    const htmlSrcDoc = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />
        <script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
        <style>
          body, html, #map { margin: 0; padding: 0; width: 100%; height: 100%; background: #eee; }
          .leaflet-control-attribution { display: none !important; }
        </style>
      </head>
      <body>
        <div id="map"></div>
        <script>
          var map = L.map('map').setView([${latitude}, ${longitude}], 13);
          L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(map);

          var marker = L.marker([${latitude}, ${longitude}]).addTo(map);

          function updateMarker(lat, lng) {
            marker.setLatLng([lat, lng]);
            map.setView([lat, lng], 15);
          }

          ${interactive ? `
          map.on('click', function(e) {
            var lat = e.latlng.lat;
            var lng = e.latlng.lng;
            updateMarker(lat, lng);
            window.parent.postMessage({ type: 'MAP_CLICK', lat: lat, lng: lng }, '*');
          });
          ` : ''}

          window.addEventListener('message', function(e) {
            if (e.data && e.data.type === 'UPDATE_MARKER') {
              updateMarker(e.data.lat, e.data.lng);
            }
          });
        </script>
      </body>
      </html>
    `;

    return (
      <View style={styles.container}>
        <iframe
          ref={iframeRef}
          srcDoc={htmlSrcDoc}
          style={{ width: '100%', height: '100%', border: 'none' }}
          title="Web Map"
        />
      </View>
    );
  }

  // MOBILE RENDERING (REACT NATIVE MAPS)
  if (MapView && Marker) {
    return (
      <View style={styles.container}>
        <MapView
          style={styles.map}
          initialRegion={{
            latitude,
            longitude,
            latitudeDelta: 0.015,
            longitudeDelta: 0.0121,
          }}
          region={{
            latitude,
            longitude,
            latitudeDelta: 0.015,
            longitudeDelta: 0.0121,
          }}
          onPress={handleMobileMapPress}
        >
          <Marker
            coordinate={{ latitude, longitude }}
            title="Lokasi Laporan"
            description={`${latitude}, ${longitude}`}
          />
        </MapView>
      </View>
    );
  }

  // FALLBACK
  return (
    <View style={[styles.container, styles.fallback]}>
      <Text style={styles.fallbackText}>Maps Not Available</Text>
      <Text style={styles.fallbackCoords}>
        Lat: {latitude.toFixed(6)}, Lng: {longitude.toFixed(6)}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 250,
    width: '100%',
    borderRadius: 24,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#EAEAEA',
  },
  map: {
    ...StyleSheet.absoluteFillObject,
  },
  fallback: {
    backgroundColor: '#F5F5F5',
    justifyContent: 'center',
    alignItems: 'center',
  },
  fallbackText: {
    fontSize: 16,
    color: '#777777',
    fontWeight: 'bold',
  },
  fallbackCoords: {
    fontSize: 12,
    color: '#999999',
    marginTop: 4,
  },
});
