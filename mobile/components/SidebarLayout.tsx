import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
  Dimensions,
  Image,
  SafeAreaView,
  StatusBar,
  TouchableWithoutFeedback,
  ActivityIndicator,
} from 'react-native';
import { useRouter, usePathname } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Ionicons } from '@expo/vector-icons';
import api from '../services/api';
import { UPLOADS_URL } from '../constants/config';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const SIDEBAR_WIDTH = 280;

interface SidebarLayoutProps {
  children: React.ReactNode;
  title?: string;
  subtitle?: string;
}

export default function SidebarLayout({ children, title, subtitle }: SidebarLayoutProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [user, setUser] = useState<{ name: string; email: string; avatar: string | null } | null>(null);
  const [loading, setLoading] = useState(false);

  const slideAnim = useRef(new Animated.Value(-SIDEBAR_WIDTH)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    fetchProfile();
  }, [pathname]);

  const fetchProfile = async () => {
    try {
      const storedUser = await AsyncStorage.getItem('user');
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
      
      const res = await api.get('/users/profile');
      if (res.data) {
        setUser(res.data);
        await AsyncStorage.setItem('user', JSON.stringify(res.data));
      }
    } catch (err) {
      console.log('Error fetching user profile in sidebar:', err);
    }
  };

  const toggleSidebar = (open: boolean) => {
    if (open) {
      setIsOpen(true);
      Animated.parallel([
        Animated.timing(slideAnim, {
          toValue: 0,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.timing(fadeAnim, {
          toValue: 0.5,
          duration: 300,
          useNativeDriver: true,
        }),
      ]).start();
    } else {
      Animated.parallel([
        Animated.timing(slideAnim, {
          toValue: -SIDEBAR_WIDTH,
          duration: 250,
          useNativeDriver: true,
        }),
        Animated.timing(fadeAnim, {
          toValue: 0,
          duration: 250,
          useNativeDriver: true,
        }),
      ]).start(() => {
        setIsOpen(false);
      });
    }
  };

  const handleNavigate = (route: string) => {
    toggleSidebar(false);
    // Use setTimeout to allow drawer to close before transition
    setTimeout(() => {
      router.replace(route as any);
    }, 150);
  };

  const handleLogout = async () => {
    toggleSidebar(false);
    setTimeout(async () => {
      await AsyncStorage.removeItem('token');
      await AsyncStorage.removeItem('user');
      router.replace('/welcome');
    }, 150);
  };

  const menuItems = [
    { label: 'Dashboard', icon: 'grid-outline', route: '/dashboard' },
    { label: 'Daftar Laporan', icon: 'document-text-outline', route: '/reports' },
    { label: 'Buat Laporan Baru', icon: 'add-circle-outline', route: '/create-report' },
    { label: 'Profile', icon: 'person-outline', route: '/profile' },
  ];

  const avatarUrl = user?.avatar
    ? { uri: `${UPLOADS_URL}/${user.avatar}?t=${Date.now()}` }
    : require('../assets/images/react-logo.png'); // fallback to default local image

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />
      
      {/* HEADER BAR */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => toggleSidebar(true)} style={styles.headerButton}>
          <Ionicons name="menu-outline" size={28} color="#1E1E1E" />
        </TouchableOpacity>
        
        <View style={styles.headerTitleContainer}>
          <Text style={styles.headerTitle} numberOfLines={1}>
            {title || 'MAU LAPOR'}
          </Text>
          {subtitle && (
            <Text style={styles.headerSubtitle} numberOfLines={1}>
              {subtitle}
            </Text>
          )}
        </View>

        <TouchableOpacity onPress={() => handleNavigate('/profile')} style={styles.avatarContainer}>
          <Image source={avatarUrl} style={styles.headerAvatar} />
        </TouchableOpacity>
      </View>

      {/* SCREEN CONTENT */}
      <View style={styles.content}>
        {children}
      </View>

      {/* SIDEBAR DRAWER OVERLAY */}
      {isOpen && (
        <TouchableWithoutFeedback onPress={() => toggleSidebar(false)}>
          <Animated.View style={[styles.overlay, { opacity: fadeAnim }]} />
        </TouchableWithoutFeedback>
      )}

      {/* SIDEBAR PANEL */}
      <Animated.View style={[styles.sidebar, { transform: [{ translateX: slideAnim }] }]}>
        <View style={styles.sidebarHeader}>
          <View style={styles.logoContainer}>
            <Text style={styles.logoMain}>
              MAU <Text style={styles.logoHighlight}>LAPOR</Text>
            </Text>
            <Text style={styles.logoSub}>Dashboard Warga</Text>
          </View>
          <TouchableOpacity onPress={() => toggleSidebar(false)} style={styles.closeButton}>
            <Ionicons name="close-outline" size={26} color="#1E1E1E" />
          </TouchableOpacity>
        </View>

        {/* MENU ITEMS */}
        <View style={styles.menuContainer}>
          {menuItems.map((item) => {
            const isActive = pathname === item.route;
            return (
              <TouchableOpacity
                key={item.route}
                onPress={() => handleNavigate(item.route)}
                style={[styles.menuItem, isActive && styles.activeMenuItem]}
              >
                <Ionicons
                  name={item.icon as any}
                  size={22}
                  color={isActive ? '#DE5E96' : '#555555'}
                  style={styles.menuIcon}
                />
                <Text style={[styles.menuItemText, isActive && styles.activeMenuItemText]}>
                  {item.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* LOGOUT BUTTON */}
        <View style={styles.footer}>
          <TouchableOpacity onPress={handleLogout} style={styles.logoutButton}>
            <Text style={styles.logoutText}>Logout</Text>
          </TouchableOpacity>
        </View>
      </Animated.View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAF5F8',
  },
  header: {
    height: 70,
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F0EAF0',
    elevation: 2,
    shadowColor: '#000000',
    shadowOpacity: 0.05,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 2 },
  },
  headerButton: {
    width: 44,
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 22,
    backgroundColor: '#F7F2F6',
  },
  headerTitleContainer: {
    flex: 1,
    marginLeft: 12,
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#111111',
  },
  headerSubtitle: {
    fontSize: 12,
    color: '#777777',
    marginTop: 2,
  },
  avatarContainer: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 2,
    borderColor: '#E88EB2',
    overflow: 'hidden',
  },
  headerAvatar: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  content: {
    flex: 1,
    backgroundColor: '#FAF5F8',
  },
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: '#000000',
    zIndex: 99,
  },
  sidebar: {
    position: 'absolute',
    top: 0,
    left: 0,
    bottom: 0,
    width: SIDEBAR_WIDTH,
    backgroundColor: '#FFFFFF',
    zIndex: 100,
    paddingTop: 20,
    borderRightWidth: 1,
    borderRightColor: '#F0EAF0',
  },
  sidebarHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingBottom: 24,
    borderBottomWidth: 1,
    borderBottomColor: '#F5EFF5',
  },
  logoContainer: {
    flex: 1,
  },
  logoMain: {
    fontSize: 24,
    fontWeight: '900',
    color: '#4BB489',
    letterSpacing: -1,
  },
  logoHighlight: {
    color: '#DE5E96',
  },
  logoSub: {
    fontSize: 12,
    color: '#777777',
    marginTop: 2,
  },
  closeButton: {
    padding: 6,
    borderRadius: 18,
    backgroundColor: '#F5EFF5',
  },
  menuContainer: {
    paddingTop: 24,
    paddingHorizontal: 16,
    flex: 1,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 16,
    marginBottom: 8,
  },
  activeMenuItem: {
    backgroundColor: '#F5D0E0',
  },
  menuIcon: {
    marginRight: 14,
  },
  menuItemText: {
    fontSize: 16,
    color: '#444444',
    fontWeight: '500',
  },
  activeMenuItemText: {
    color: '#C63B72',
    fontWeight: '700',
  },
  footer: {
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: '#F5EFF5',
  },
  logoutButton: {
    width: '100%',
    height: 48,
    borderWidth: 1.5,
    borderColor: '#E25E5E',
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoutText: {
    fontSize: 16,
    color: '#E25E5E',
    fontWeight: 'bold',
  },
});
