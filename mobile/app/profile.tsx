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
  Platform,
} from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import * as ImagePicker from 'expo-image-picker';
import AsyncStorage from '@react-native-async-storage/async-storage';
import SidebarLayout from '../components/SidebarLayout';
import api from '../services/api';
import { UPLOADS_URL } from '../constants/config';

export default function ProfileScreen() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [avatarUri, setAvatarUri] = useState<string | null>(null);
  const [avatarFilename, setAvatarFilename] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    setFetching(true);
    try {
      const res = await api.get('/users/profile');
      if (res.data) {
        setName(res.data.name || '');
        setEmail(res.data.email || '');
        if (res.data.avatar) {
          setAvatarFilename(res.data.avatar);
        }
      }
    } catch (err) {
      console.log('Error fetching profile:', err);
      Alert.alert('Error', 'Gagal memuat profil pengguna');
    } finally {
      setFetching(false);
    }
  };

  const handlePickAvatar = async () => {
    Alert.alert(
      'Ubah Foto Profil',
      'Pilih sumber foto:',
      [
        {
          text: 'Kamera',
          onPress: () => launchPicker(true),
        },
        {
          text: 'Galeri',
          onPress: () => launchPicker(false),
        },
        {
          text: 'Batal',
          style: 'cancel',
        },
      ],
      { cancelable: true }
    );
  };

  const launchPicker = async (useCamera: boolean) => {
    try {
      let result;
      if (useCamera) {
        result = await ImagePicker.launchCameraAsync({
          allowsEditing: true,
          aspect: [1, 1],
          quality: 0.8,
        });
      } else {
        result = await ImagePicker.launchImageLibraryAsync({
          mediaTypes: ['images'],
          allowsEditing: true,
          aspect: [1, 1],
          quality: 0.8,
        });
      }

      if (!result.canceled && result.assets && result.assets.length > 0) {
        setAvatarUri(result.assets[0].uri);
      }
    } catch (err) {
      console.log('Error picking avatar:', err);
      Alert.alert('Gagal', 'Gagal mengambil gambar');
    }
  };

  const handleSaveProfile = async () => {
    if (!name.trim()) {
      Alert.alert('Perhatian', 'Nama tidak boleh kosong');
      return;
    }

    setLoading(true);
    try {
      const formData = new FormData();
      formData.append('name', name.trim());
      
      if (password.trim()) {
        formData.append('password', password);
      }

      if (avatarUri) {
        const filename = avatarUri.split('/').pop() || 'avatar.jpg';
        const match = /\.(\w+)$/.exec(filename);
        const type = match ? `image/${match[1]}` : `image/jpeg`;

        if (Platform.OS !== 'web') {
          formData.append('avatar', {
            uri: avatarUri,
            name: filename,
            type,
          } as any);
        } else {
          const res = await fetch(avatarUri);
          const blob = await res.blob();
          formData.append('avatar', blob, filename);
        }
      }

      const res = await api.put('/users/profile', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      if (res.data) {
        // Refetch latest profile from database to get correct updated state
        const profileRes = await api.get('/users/profile');
        if (profileRes.data) {
          await AsyncStorage.setItem('user', JSON.stringify(profileRes.data));
          setName(profileRes.data.name || '');
          setEmail(profileRes.data.email || '');
          if (profileRes.data.avatar) {
            setAvatarFilename(profileRes.data.avatar);
          }
          setAvatarUri(null); // clear temporary local uri
          setPassword(''); // clear password text
        }
        
        Alert.alert('Sukses', 'Profil berhasil diperbarui!');
      }
    } catch (err: any) {
      console.log('Update profile error:', err);
      const errMsg = err.response?.data?.message || 'Gagal menyimpan perubahan profil.';
      Alert.alert('Gagal', errMsg);
    } finally {
      setLoading(false);
    }
  };

  const getAvatarSource = () => {
    if (avatarUri) {
      return { uri: avatarUri };
    }
    if (avatarFilename) {
      return { uri: `${UPLOADS_URL}/${avatarFilename}?t=${Date.now()}` };
    }
    return require('../assets/images/react-logo.png'); // default fallback
  };

  return (
    <SidebarLayout title="Profile Saya" subtitle="Kelola informasi akun kamu">
      {fetching ? (
        <View style={styles.center}>
          <ActivityIndicator size="large" color="#E88EB2" />
        </View>
      ) : (
        <ScrollView contentContainerStyle={styles.scrollContainer} keyboardShouldPersistTaps="handled">
          
          <View style={styles.profileCard}>
            
            {/* AVATAR BOX */}
            <View style={styles.avatarSection}>
              <View style={styles.avatarBorder}>
                <Image source={getAvatarSource()} style={styles.avatarImage} />
              </View>

              <TouchableOpacity onPress={handlePickAvatar} style={styles.uploadBtnContainer}>
                <LinearGradient
                  colors={['#E83E7E', '#4CAF7E']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={styles.uploadBtn}
                >
                  <Text style={styles.uploadBtnText}>Upload Foto</Text>
                </LinearGradient>
              </TouchableOpacity>
            </View>

            {/* FORM FIELDS */}
            <View style={styles.form}>
              <View style={styles.inputGroup}>
                <Text style={styles.label}>Nama</Text>
                <TextInput
                  placeholder="Masukkan nama..."
                  placeholderTextColor="#999999"
                  value={name}
                  onChangeText={setName}
                  style={styles.input}
                />
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.label}>Email</Text>
                <TextInput
                  value={email}
                  editable={false}
                  style={[styles.input, styles.disabledInput]}
                />
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.label}>Password Baru</Text>
                <TextInput
                  placeholder="Kosongkan jika tidak ingin mengganti"
                  placeholderTextColor="#999999"
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry
                  autoCapitalize="none"
                  style={styles.input}
                />
              </View>

              {/* SAVE BUTTON */}
              <TouchableOpacity onPress={handleSaveProfile} disabled={loading} style={styles.saveBtnContainer}>
                <LinearGradient
                  colors={['#E83E7E', '#4CAF7E']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={styles.saveBtn}
                >
                  {loading ? (
                    <ActivityIndicator color="#FFFFFF" size="small" />
                  ) : (
                    <Text style={styles.saveBtnText}>Simpan Perubahan</Text>
                  )}
                </LinearGradient>
              </TouchableOpacity>
            </View>

          </View>
          
        </ScrollView>
      )}
    </SidebarLayout>
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  scrollContainer: {
    padding: 16,
    paddingBottom: 40,
    alignItems: 'center',
  },
  profileCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 30,
    padding: 24,
    width: '100%',
    maxWidth: 450,
    borderWidth: 1,
    borderColor: '#F0EAF0',
    elevation: 3,
    shadowColor: '#000000',
    shadowOpacity: 0.05,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
  },
  avatarSection: {
    alignItems: 'center',
    marginBottom: 28,
    gap: 16,
  },
  avatarBorder: {
    width: 140,
    height: 140,
    borderRadius: 70,
    borderWidth: 3,
    borderColor: '#E88EB2',
    overflow: 'hidden',
    elevation: 2,
    shadowColor: '#DE5E96',
    shadowOpacity: 0.1,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 2 },
  },
  avatarImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  uploadBtnContainer: {
    borderRadius: 20,
    overflow: 'hidden',
  },
  uploadBtn: {
    paddingHorizontal: 24,
    paddingVertical: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  uploadBtnText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 14,
  },
  form: {
    gap: 18,
  },
  inputGroup: {
    gap: 8,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#555555',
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
  disabledInput: {
    backgroundColor: '#F5F5F5',
    color: '#777777',
    borderColor: '#E5E7EB',
  },
  saveBtnContainer: {
    borderRadius: 24,
    overflow: 'hidden',
    marginTop: 10,
    elevation: 3,
    shadowColor: '#E83E7E',
    shadowOpacity: 0.2,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
  },
  saveBtn: {
    height: 56,
    justifyContent: 'center',
    alignItems: 'center',
  },
  saveBtnText: {
    fontSize: 16,
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
});
