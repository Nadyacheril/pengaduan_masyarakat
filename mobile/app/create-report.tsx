import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Image,
  Alert,
  ActivityIndicator,
  Modal,
  FlatList,
  Platform,
} from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import SidebarLayout from '../components/SidebarLayout';
import MapComponent from '../components/MapComponent';
import api from '../services/api';

export default function CreateReportScreen() {
  const router = useRouter();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [categoryName, setCategoryName] = useState('Pilih Kategori');
  const [searchQuery, setSearchQuery] = useState('');
  const [address, setAddress] = useState('');
  const [district, setDistrict] = useState('');
  const [latitude, setLatitude] = useState(-6.4025); // Default Depok
  const [longitude, setLongitude] = useState(106.7942);
  const [imageUri, setImageUri] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [isCategoryModalVisible, setIsCategoryModalVisible] = useState(false);

  const categories = [
    { id: '1', label: 'Jalan Rusak (Damaged Roads)' },
    { id: '2', label: 'Sampah (Garbage)' },
    { id: '3', label: 'Lampu Jalan (Street Lights)' },
    { id: '4', label: 'Keamanan (Security)' },
    { id: '5', label: 'Banjir (Flood)' },
    { id: '6', label: 'Lalu Lintas (Traffic)' },
  ];

  // Request media library and camera permissions on mount
  useEffect(() => {
    (async () => {
      if (Platform.OS !== 'web') {
        const { status: libraryStatus } = await ImagePicker.requestMediaLibraryPermissionsAsync();
        const { status: cameraStatus } = await ImagePicker.requestCameraPermissionsAsync();
        if (libraryStatus !== 'granted' || cameraStatus !== 'granted') {
          console.warn('Image picker or camera permissions were not fully granted.');
        }
      }
    })();
  }, []);

  const handleSelectCategory = (id: string, label: string) => {
    setCategoryId(id);
    setCategoryName(label);
    setIsCategoryModalVisible(false);
  };

  const handlePickImage = async (useCamera: boolean) => {
    try {
      let result;
      if (useCamera) {
        result = await ImagePicker.launchCameraAsync({
          allowsEditing: true,
          aspect: [4, 3],
          quality: 0.8,
        });
      } else {
        result = await ImagePicker.launchImageLibraryAsync({
          mediaTypes: ['images'],
          allowsEditing: true,
          aspect: [4, 3],
          quality: 0.8,
        });
      }

      if (!result.canceled && result.assets && result.assets.length > 0) {
        setImageUri(result.assets[0].uri);
      }
    } catch (err) {
      console.log('Error picking image:', err);
      Alert.alert('Gagal', 'Terjadi kesalahan saat memilih gambar');
    }
  };

  const handleMapLocationSelect = async (lat: number, lng: number) => {
    setLatitude(lat);
    setLongitude(lng);

    try {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}`
      );
      const data = await res.json();
      if (data.display_name) {
        setAddress(data.display_name);
        const kecamatan =
          data.address?.suburb ||
          data.address?.city_district ||
          data.address?.town ||
          '';
        setDistrict(kecamatan);
      }
    } catch (err) {
      console.log('Reverse geocoding error:', err);
    }
  };

  const handleSearchLocation = async () => {
    if (!searchQuery.trim()) return;

    try {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(
          searchQuery
        )}, Depok, Jawa Barat`
      );
      const data = await res.json();

      if (data.length > 0) {
        const lat = parseFloat(data[0].lat);
        const lng = parseFloat(data[0].lon);
        setLatitude(lat);
        setLongitude(lng);
        setAddress(data[0].display_name);

        // Fetch reverse geocode to resolve district
        const reverseRes = await fetch(
          `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}`
        );
        const reverseData = await reverseRes.json();
        const kecamatan =
          reverseData.address?.suburb ||
          reverseData.address?.city_district ||
          reverseData.address?.town ||
          '';
        setDistrict(kecamatan);
      } else {
        Alert.alert('Lokasi tidak ditemukan', 'Silakan masukkan nama jalan/area di Depok.');
      }
    } catch (err) {
      console.log('Search location error:', err);
      Alert.alert('Error', 'Terjadi kesalahan saat mencari lokasi');
    }
  };

  const handleSubmit = async () => {
    if (!title || !description || !categoryId || !address) {
      Alert.alert('Perhatian', 'Harap isi judul, deskripsi, kategori, dan lokasi.');
      return;
    }

    setLoading(true);
    try {
      const formData = new FormData();
      formData.append('title', title);
      formData.append('description', description);
      formData.append('location', address);
      formData.append('district', district);
      formData.append('category_id', categoryId);
      formData.append('latitude', String(latitude));
      formData.append('longitude', String(longitude));

      if (imageUri) {
        const filename = imageUri.split('/').pop() || 'photo.jpg';
        const match = /\.(\w+)$/.exec(filename);
        const type = match ? `image/${match[1]}` : `image/jpeg`;

        if (Platform.OS !== 'web') {
          formData.append('image', {
            uri: imageUri,
            name: filename,
            type,
          } as any);
        } else {
          const res = await fetch(imageUri);
          const blob = await res.blob();
          formData.append('image', blob, filename);
        }
      }

      await api.post('/reports', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      Alert.alert('Sukses', 'Laporan berhasil dibuat!', [
        { text: 'OK', onPress: () => router.replace('/dashboard') },
      ]);
    } catch (err: any) {
      console.log('Submit report error:', err);
      const errMsg = err.response?.data?.message || 'Gagal mengirimkan laporan ke server.';
      Alert.alert('Gagal', errMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SidebarLayout title="MAU LAPOR">
      <ScrollView contentContainerStyle={styles.scrollContainer} keyboardShouldPersistTaps="handled">
        
        {/* HEADER GRADIENT BOX */}
        <LinearGradient
          colors={['#E83E7E', '#4CAF7E']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.gradientHeader}
        >
          <Text style={styles.headerTitle}>Buat Laporan Baru</Text>
          <Text style={styles.headerSubtitle}>Suaramu akan didengar oleh pemerintah Kota Depok</Text>
        </LinearGradient>

        <View style={styles.formContainer}>
          {/* TITLE INPUT */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Judul Laporan</Text>
            <TextInput
              placeholder="Contoh: Jalan berlubang di depan rumah"
              placeholderTextColor="#999999"
              value={title}
              onChangeText={setTitle}
              style={styles.input}
            />
          </View>

          {/* DESCRIPTION INPUT */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Deskripsi Masalah</Text>
            <TextInput
              placeholder="Jelaskan secara detail masalah yang kamu temui..."
              placeholderTextColor="#999999"
              value={description}
              onChangeText={setDescription}
              multiline
              numberOfLines={4}
              style={[styles.input, styles.textArea]}
            />
          </View>

          {/* CATEGORY DROPDOWN */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Kategori</Text>
            <TouchableOpacity
              onPress={() => setIsCategoryModalVisible(true)}
              style={styles.dropdownTrigger}
            >
              <Text style={styles.dropdownText}>{categoryName}</Text>
              <Ionicons name="chevron-down-outline" size={20} color="#777777" />
            </TouchableOpacity>
          </View>

          {/* SEARCH LOCATION */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Cari Lokasi</Text>
            <View style={styles.searchRow}>
              <TextInput
                placeholder="Cari nama jalan atau area..."
                placeholderTextColor="#999999"
                value={searchQuery}
                onChangeText={setSearchQuery}
                style={[styles.input, { flex: 1, marginBottom: 0 }]}
              />
              <TouchableOpacity onPress={handleSearchLocation} style={styles.searchButton}>
                <Text style={styles.searchButtonText}>Cari</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* DISPLAY ADDRESS */}
          {/* <View style={styles.inputGroup}>
            <Text style={styles.label}>Lokasi</Text>
            <TextInput
              placeholder="Alamat akan muncul otomatis"
              placeholderTextColor="#999999"
              value={address}
              editable={false}
              style={[styles.input, styles.disabledInput]}
              multiline
            />
          </View> */}

          {/* INTERACTIVE MAP */}
          {/* <View style={styles.inputGroup}>
            <Text style={styles.label}>📍 Klik di peta untuk memilih lokasi</Text>
            <MapComponent
              latitude={latitude}
              longitude={longitude}
              onLocationSelect={handleMapLocationSelect}
              interactive={true}
            />
          </View> */}

          {/* LOCATION INPUT */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>
              {Platform.OS === 'web'
                ? '📍 Klik di peta untuk memilih lokasi'
                : '📍 Masukkan lokasi manual'}
            </Text>

            {Platform.OS === 'web' ? (
              <MapComponent
                latitude={latitude}
                longitude={longitude}
                onLocationSelect={handleMapLocationSelect}
                interactive={true}
              />
            ) : (
              <View style={{ gap: 12 }}>
                <TextInput
                  placeholder="Contoh: Jl. Margonda Raya"
                  placeholderTextColor="#999999"
                  value={address}
                  onChangeText={setAddress}
                  style={styles.input}
                  multiline
                />

                <TextInput
                  placeholder="Kecamatan"
                  placeholderTextColor="#999999"
                  value={district}
                  onChangeText={setDistrict}
                  style={styles.input}
                />

                <TextInput
                  placeholder="Latitude (opsional)"
                  placeholderTextColor="#999999"
                  value={String(latitude)}
                  onChangeText={(text) => setLatitude(Number(text) || 0)}
                  keyboardType="numeric"
                  style={styles.input}
                />

                <TextInput
                  placeholder="Longitude (opsional)"
                  placeholderTextColor="#999999"
                  value={String(longitude)}
                  onChangeText={(text) => setLongitude(Number(text) || 0)}
                  keyboardType="numeric"
                  style={styles.input}
                />
              </View>
            )}
          </View>

          {/* IMAGE ATTACHMENT */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Foto Bukti</Text>
            <View style={styles.imagePickerRow}>
              <TouchableOpacity
                onPress={() => handlePickImage(false)}
                style={styles.imagePickerButton}
              >
                <Ionicons name="images-outline" size={22} color="#DE5E96" />
                <Text style={styles.imagePickerText}>Galeri</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => handlePickImage(true)}
                style={styles.imagePickerButton}
              >
                <Ionicons name="camera-outline" size={22} color="#4CAF7E" />
                <Text style={styles.imagePickerText}>Kamera</Text>
              </TouchableOpacity>
            </View>

            {imageUri && (
              <View style={styles.previewContainer}>
                <Image source={{ uri: imageUri }} style={styles.previewImage} />
                <TouchableOpacity onPress={() => setImageUri(null)} style={styles.removeImageButton}>
                  <Ionicons name="close-circle" size={24} color="#E74C3C" />
                </TouchableOpacity>
              </View>
            )}
          </View>

          {/* SUBMIT BUTTON */}
          <TouchableOpacity onPress={handleSubmit} disabled={loading} style={styles.submitContainer}>
            <LinearGradient
              colors={['#E83E7E', '#4CAF7E']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.submitButton}
            >
              {loading ? (
                <ActivityIndicator color="#FFFFFF" size="small" />
              ) : (
                <View style={styles.submitInner}>
                  <Text style={styles.submitText}>Kirim Laporan</Text>
                  <Ionicons name="paper-plane" size={20} color="#FFFFFF" />
                </View>
              )}
            </LinearGradient>
          </TouchableOpacity>

        </View>

        {/* CATEGORY MODAL DIALOG */}
        <Modal
          visible={isCategoryModalVisible}
          transparent={true}
          animationType="fade"
          onRequestClose={() => setIsCategoryModalVisible(false)}
        >
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              <Text style={styles.modalTitle}>Pilih Kategori Laporan</Text>
              <FlatList
                data={categories}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                  <TouchableOpacity
                    onPress={() => handleSelectCategory(item.id, item.label)}
                    style={styles.modalItem}
                  >
                    <Text style={styles.modalItemText}>{item.label}</Text>
                  </TouchableOpacity>
                )}
              />
              <TouchableOpacity
                onPress={() => setIsCategoryModalVisible(false)}
                style={styles.modalCloseButton}
              >
                <Text style={styles.modalCloseText}>Batal</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>

      </ScrollView>
    </SidebarLayout>
  );
}

const styles = StyleSheet.create({
  scrollContainer: {
    paddingBottom: 40,
  },
  gradientHeader: {
    padding: 24,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#F9F9F9',
    marginTop: 8,
  },
  formContainer: {
    padding: 16,
    gap: 20,
  },
  inputGroup: {
    gap: 8,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333333',
  },
  input: {
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 16,
    height: 56,
    paddingHorizontal: 16,
    fontSize: 15,
    color: '#111111',
    backgroundColor: '#FFFFFF',
  },
  textArea: {
    height: 120,
    paddingTop: 16,
    paddingBottom: 16,
    textAlignVertical: 'top',
  },
  disabledInput: {
    backgroundColor: '#F5F5F5',
    color: '#777777',
    height: 'auto',
    minHeight: 56,
    paddingVertical: 12,
  },
  dropdownTrigger: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 16,
    height: 56,
    paddingHorizontal: 16,
    backgroundColor: '#FFFFFF',
  },
  dropdownText: {
    fontSize: 15,
    color: '#333333',
  },
  searchRow: {
    flexDirection: 'row',
    gap: 12,
  },
  searchButton: {
    backgroundColor: '#1E1E1E',
    borderRadius: 16,
    width: 80,
    height: 56,
    justifyContent: 'center',
    alignItems: 'center',
  },
  searchButtonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 15,
  },
  imagePickerRow: {
    flexDirection: 'row',
    gap: 16,
  },
  imagePickerButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: 52,
    borderWidth: 1.5,
    borderColor: '#E5E7EB',
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
    gap: 8,
  },
  imagePickerText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#555555',
  },
  previewContainer: {
    marginTop: 10,
    borderRadius: 24,
    overflow: 'hidden',
    position: 'relative',
    height: 200,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  previewImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  removeImageButton: {
    position: 'absolute',
    top: 12,
    right: 12,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
  },
  submitContainer: {
    borderRadius: 24,
    overflow: 'hidden',
    marginTop: 10,
    elevation: 3,
    shadowColor: '#E83E7E',
    shadowOpacity: 0.2,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
  },
  submitButton: {
    height: 56,
    justifyContent: 'center',
    alignItems: 'center',
  },
  submitInner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  submitText: {
    fontSize: 16,
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  modalContent: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    width: '100%',
    maxHeight: '70%',
    padding: 20,
    gap: 16,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#111111',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
    paddingBottom: 10,
  },
  modalItem: {
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#F5F5F5',
  },
  modalItemText: {
    fontSize: 15,
    color: '#333333',
  },
  modalCloseButton: {
    alignItems: 'center',
    paddingVertical: 12,
    backgroundColor: '#FAF5F8',
    borderRadius: 16,
  },
  modalCloseText: {
    color: '#777777',
    fontWeight: 'bold',
    fontSize: 15,
  },
});
