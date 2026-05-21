import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, SafeAreaView } from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';

export default function WelcomeScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.contentContainer}>
        {/* LOGO SECTION */}
        <View style={styles.logoSection}>
          <View style={styles.iconWrapper}>
            <Image
              source={require('../assets/images/react-logo.png')}
              style={styles.logoIcon}
              resizeMode="contain"
            />
          </View>
          <Text style={styles.logoText}>
            MAU <Text style={styles.logoHighlight}>LAPOR</Text>
          </Text>
          <Text style={styles.subLogoText}>Aspirasi Warga Depok</Text>
        </View>

        {/* INFO SECTION */}
        <View style={styles.infoSection}>
          <Text style={styles.tagline}>Sampaikan Keluhan Anda Secara Langsung</Text>
          <Text style={styles.description}>
            Laporkan masalah jalan rusak, sampah, lampu jalan, banjir, keamanan, dan lalu lintas di sekitar Anda untuk Depok yang lebih baik.
          </Text>
        </View>

        {/* BUTTONS SECTION */}
        <View style={styles.buttonSection}>
          <TouchableOpacity onPress={() => router.push('/login')} style={styles.buttonContainer}>
            <LinearGradient
              colors={['#E83E7E', '#4CAF7E']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.loginButton}
            >
              <Text style={styles.loginText}>Masuk Ke Akun</Text>
            </LinearGradient>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => router.push('/register')} style={styles.registerButton}>
            <Text style={styles.registerText}>Daftar Baru</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  contentContainer: {
    flex: 1,
    paddingHorizontal: 28,
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingVertical: 40,
  },
  logoSection: {
    alignItems: 'center',
  },
  iconWrapper: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#FAF0F4',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
    elevation: 4,
    shadowColor: '#DE5E96',
    shadowOpacity: 0.1,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
  },
  logoIcon: {
    width: 60,
    height: 60,
  },
  logoText: {
    fontSize: 36,
    fontWeight: '900',
    color: '#4CAF7E',
    letterSpacing: -1,
  },
  logoHighlight: {
    color: '#E83E7E',
  },
  subLogoText: {
    fontSize: 14,
    color: '#777777',
    fontWeight: '600',
    marginTop: 4,
    textTransform: 'uppercase',
    letterSpacing: 1.5,
  },
  infoSection: {
    alignItems: 'center',
    marginVertical: 20,
  },
  tagline: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1F2937',
    textAlign: 'center',
    marginBottom: 12,
    lineHeight: 30,
  },
  description: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
    lineHeight: 22,
    paddingHorizontal: 10,
  },
  buttonSection: {
    width: '100%',
    gap: 14,
  },
  buttonContainer: {
    width: '100%',
    borderRadius: 24,
    overflow: 'hidden',
    elevation: 3,
    shadowColor: '#E83E7E',
    shadowOpacity: 0.2,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
  },
  loginButton: {
    width: '100%',
    height: 56,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loginText: {
    fontSize: 16,
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  registerButton: {
    width: '100%',
    height: 56,
    borderWidth: 2,
    borderColor: '#EAEAEA',
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
  },
  registerText: {
    fontSize: 16,
    color: '#4B5563',
    fontWeight: 'bold',
  },
});
