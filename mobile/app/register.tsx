import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import api from '../services/api';

export default function RegisterScreen() {
  const router = useRouter();
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    if (!username || !email || !password || !confirmPassword) {
      Alert.alert('Perhatian', 'Semua field wajib diisi');
      return;
    }

    // Basic email format check
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      Alert.alert('Format Email Salah', 'Silakan masukkan email yang valid');
      return;
    }

    if (password.length < 6) {
      Alert.alert('Password Kurang', 'Password harus minimal 6 karakter');
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert('Password Tidak Cocok', 'Konfirmasi password tidak sama');
      return;
    }

    setLoading(true);
    try {
      // Map username from form to 'name' expected by backend
      const res = await api.post('/auth/register', {
        name: username.trim(),
        email: email.trim(),
        password,
        phone: '',
        address: '',
      });

      if (res.data) {
        Alert.alert(
          'Registrasi Berhasil',
          'Akun Anda berhasil dibuat. Silakan login.',
          [{ text: 'OK', onPress: () => router.replace('/login') }]
        );
      }
    } catch (err: any) {
      console.log('Register error:', err);
      const errMsg = err.response?.data?.message || 'Email sudah terdaftar atau terjadi kesalahan database';
      Alert.alert('Registrasi Gagal', errMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        <ScrollView contentContainerStyle={styles.scrollContainer} keyboardShouldPersistTaps="handled">
          
          {/* BACK BUTTON */}
          <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
            <Ionicons name="arrow-back-outline" size={24} color="#1F2937" />
          </TouchableOpacity>

          {/* TITLE SECTION */}
          <View style={styles.titleSection}>
            <Text style={styles.logoText}>
              MAU <Text style={styles.logoHighlight}>LAPOR</Text>
            </Text>
            <Text style={styles.title}>Daftar Akun Baru</Text>
            <Text style={styles.subtitle}>Buat akun untuk mulai melaporkan aspirasi Anda</Text>
          </View>

          {/* FORM SECTION */}
          <View style={styles.form}>
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Username</Text>
              <View style={styles.inputContainer}>
                <Ionicons name="person-outline" size={20} color="#777777" style={styles.inputIcon} />
                <TextInput
                  placeholder="Masukkan nama/username..."
                  placeholderTextColor="#999999"
                  value={username}
                  onChangeText={setUsername}
                  style={styles.input}
                />
              </View>
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Email</Text>
              <View style={styles.inputContainer}>
                <Ionicons name="mail-outline" size={20} color="#777777" style={styles.inputIcon} />
                <TextInput
                  placeholder="name@email.com"
                  placeholderTextColor="#999999"
                  value={email}
                  onChangeText={setEmail}
                  autoCapitalize="none"
                  keyboardType="email-address"
                  style={styles.input}
                />
              </View>
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Password</Text>
              <View style={styles.inputContainer}>
                <Ionicons name="lock-closed-outline" size={20} color="#777777" style={styles.inputIcon} />
                <TextInput
                  placeholder="Masukkan password..."
                  placeholderTextColor="#999999"
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry={!showPassword}
                  autoCapitalize="none"
                  style={styles.input}
                />
                <TouchableOpacity onPress={() => setShowPassword(!showPassword)} style={styles.eyeIcon}>
                  <Ionicons name={showPassword ? 'eye-off-outline' : 'eye-outline'} size={20} color="#777777" />
                </TouchableOpacity>
              </View>
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Konfirmasi Password</Text>
              <View style={styles.inputContainer}>
                <Ionicons name="lock-closed-outline" size={20} color="#777777" style={styles.inputIcon} />
                <TextInput
                  placeholder="Konfirmasi password..."
                  placeholderTextColor="#999999"
                  value={confirmPassword}
                  onChangeText={setConfirmPassword}
                  secureTextEntry={!showConfirmPassword}
                  autoCapitalize="none"
                  style={styles.input}
                />
                <TouchableOpacity onPress={() => setShowConfirmPassword(!showConfirmPassword)} style={styles.eyeIcon}>
                  <Ionicons name={showConfirmPassword ? 'eye-off-outline' : 'eye-outline'} size={20} color="#777777" />
                </TouchableOpacity>
              </View>
            </View>

            {/* SUBMIT BUTTON */}
            <TouchableOpacity onPress={handleRegister} disabled={loading} style={styles.buttonContainer}>
              <LinearGradient
                colors={['#E83E7E', '#4CAF7E']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.submitButton}
              >
                {loading ? (
                  <ActivityIndicator color="#FFFFFF" size="small" />
                ) : (
                  <Text style={styles.submitText}>Daftar</Text>
                )}
              </LinearGradient>
            </TouchableOpacity>
          </View>

          {/* REDIRECT SECTION */}
          <View style={styles.footer}>
            <Text style={styles.footerText}>Sudah punya akun? </Text>
            <TouchableOpacity onPress={() => router.push('/login')}>
              <Text style={styles.loginLink}>Masuk Disini</Text>
            </TouchableOpacity>
          </View>

        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  scrollContainer: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingBottom: 40,
  },
  backButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#FAF5F8',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20,
  },
  titleSection: {
    marginTop: 30,
    marginBottom: 40,
  },
  logoText: {
    fontSize: 22,
    fontWeight: '900',
    color: '#4CAF7E',
    letterSpacing: -0.5,
    marginBottom: 8,
  },
  logoHighlight: {
    color: '#E83E7E',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#111111',
  },
  subtitle: {
    fontSize: 14,
    color: '#777777',
    marginTop: 6,
  },
  form: {
    flex: 1,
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
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 16,
    height: 56,
    paddingHorizontal: 16,
    backgroundColor: '#FAFAF9',
  },
  inputIcon: {
    marginRight: 12,
  },
  input: {
    flex: 1,
    fontSize: 15,
    color: '#111111',
    height: '100%',
  },
  eyeIcon: {
    padding: 4,
  },
  buttonContainer: {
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
  submitText: {
    fontSize: 16,
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 40,
  },
  footerText: {
    fontSize: 14,
    color: '#666666',
  },
  loginLink: {
    fontSize: 14,
    color: '#E83E7E',
    fontWeight: 'bold',
  },
});
