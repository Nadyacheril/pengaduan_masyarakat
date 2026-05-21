import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  RefreshControl,
  ActivityIndicator,
  Dimensions,
} from 'react-native';
import { useRouter } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import SidebarLayout from '../components/SidebarLayout';
import api from '../services/api';
import { UPLOADS_URL } from '../constants/config';
import { Ionicons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

interface Report {
  id: number;
  title: string;
  description: string;
  location: string;
  latitude: number;
  longitude: number;
  image: string | null;
  status: 'pending' | 'proses' | 'selesai' | 'ditolak';
  created_at: string;
}

export default function DashboardScreen() {
  const router = useRouter();
  const [reports, setReports] = useState<Report[]>([]);
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    try {
      // Get user from storage
      const storedUser = await AsyncStorage.getItem('user');
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
      
      // Fetch latest profile and reports
      const [profileRes, reportsRes] = await Promise.all([
        api.get('/users/profile'),
        api.get('/reports/me'),
      ]);

      if (profileRes.data) {
        setUser(profileRes.data);
        await AsyncStorage.setItem('user', JSON.stringify(profileRes.data));
      }

      if (reportsRes.data) {
        setReports(reportsRes.data);
      }
    } catch (err) {
      console.log('Error fetching dashboard data:', err);
    } finally {
      setLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    try {
      const [profileRes, reportsRes] = await Promise.all([
        api.get('/users/profile'),
        api.get('/reports/me'),
      ]);
      if (profileRes.data) setUser(profileRes.data);
      if (reportsRes.data) setReports(reportsRes.data);
    } catch (err) {
      console.log('Error refreshing dashboard:', err);
    } finally {
      setRefreshing(false);
    }
  };

  const getStatusCounts = () => {
    const counts = {
      total: reports.length,
      pending: 0,
      proses: 0,
      selesai: 0,
      ditolak: 0,
    };

    reports.forEach((r) => {
      if (r.status === 'pending') counts.pending++;
      else if (r.status === 'proses') counts.proses++;
      else if (r.status === 'selesai') counts.selesai++;
      else if (r.status === 'ditolak') counts.ditolak++;
    });

    return counts;
  };

  const formatTodayDate = () => {
    const d = new Date();
    const day = d.getDate();
    const month = d.getMonth() + 1;
    const year = d.getFullYear();
    return `${day}/${month}/${year}`;
  };

  const stats = getStatusCounts();

  const getStatusBadgeStyle = (status: string) => {
    switch (status) {
      case 'pending':
        return { bg: '#FEF9E7', text: '#F1C40F' };
      case 'proses':
        return { bg: '#EBF5FB', text: '#2980B9' };
      case 'selesai':
        return { bg: '#E8F8F5', text: '#2ECC71' };
      case 'ditolak':
      default:
        return { bg: '#FDEDEC', text: '#E74C3C' };
    }
  };

  const getStatusNameIndo = (status: string) => {
    switch (status) {
      case 'pending':
        return 'pending';
      case 'proses':
        return 'proses';
      case 'selesai':
        return 'selesai';
      case 'ditolak':
        return 'ditolak';
      default:
        return status;
    }
  };

  return (
    <SidebarLayout title={`Selamat Datang, ${user?.name || 'chelil'}`}>
      {loading && !refreshing ? (
        <View style={styles.center}>
          <ActivityIndicator size="large" color="#E88EB2" />
        </View>
      ) : (
        <ScrollView
          contentContainerStyle={styles.scrollContainer}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={['#E88EB2']} />}
        >
          {/* STATS HEADER DETAILS */}
          <View style={styles.detailsHeader}>
            <View style={styles.detailRow}>
              <View style={styles.greenDot} />
              <Text style={styles.detailText}>Sedang berjalan</Text>
            </View>
            <View style={styles.detailRow}>
              <Ionicons name="location-outline" size={14} color="#DE5E96" style={styles.detailIcon} />
              <Text style={styles.detailText}>Kota Depok</Text>
            </View>
            <View style={styles.detailRow}>
              <Text style={styles.detailText}>Terakhir login: {formatTodayDate()}</Text>
            </View>
          </View>

          {/* COUNTERS GRID */}
          <View style={styles.statsGrid}>
            <View style={[styles.statCard, { borderLeftColor: '#E88EB2' }]}>
              <Text style={styles.statLabel}>Total Laporan</Text>
              <Text style={styles.statValue}>{stats.total}</Text>
            </View>
            <View style={[styles.statCard, { borderLeftColor: '#F1C40F' }]}>
              <Text style={styles.statLabel}>Pending</Text>
              <Text style={styles.statValue}>{stats.pending}</Text>
            </View>
            <View style={[styles.statCard, { borderLeftColor: '#2980B9' }]}>
              <Text style={styles.statLabel}>Diproses</Text>
              <Text style={styles.statValue}>{stats.proses}</Text>
            </View>
            <View style={[styles.statCard, { borderLeftColor: '#2ECC71' }]}>
              <Text style={styles.statLabel}>Selesai</Text>
              <Text style={styles.statValue}>{stats.selesai}</Text>
            </View>
            <View style={[styles.statCard, { borderLeftColor: '#E74C3C' }]}>
              <Text style={styles.statLabel}>Ditolak</Text>
              <Text style={styles.statValue}>{stats.ditolak}</Text>
            </View>
          </View>

          {/* MY LATEST REPORTS HEADER */}
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Laporan Saya Terbaru</Text>
            <TouchableOpacity onPress={() => router.push('/create-report')} style={styles.createButton}>
              <Text style={styles.createButtonText}>+ Buat Laporan Baru</Text>
            </TouchableOpacity>
          </View>

          {/* REPORTS LIST */}
          <View style={styles.reportsContainer}>
            {reports.length === 0 ? (
              <View style={styles.emptyCard}>
                <Ionicons name="document-text-outline" size={48} color="#CCCCCC" />
                <Text style={styles.emptyText}>Belum ada laporan dari Anda.</Text>
              </View>
            ) : (
              reports.map((report) => {
                const badge = getStatusBadgeStyle(report.status);
                const imageUrl = report.image
                  ? { uri: `${UPLOADS_URL}/${report.image}` }
                  : require('../assets/images/react-logo.png'); // fallback
                
                return (
                  <TouchableOpacity
                    key={report.id}
                    onPress={() => router.push(`/reports/${report.id}` as any)}
                    style={styles.reportCard}
                  >
                    <Image source={imageUrl} style={styles.reportImage} />
                    <View style={styles.reportContent}>
                      <Text style={styles.reportTitle}>{report.title}</Text>
                      <Text style={styles.reportDesc}>: {report.description}</Text>
                      <Text style={styles.reportLoc} numberOfLines={2}>
                        {report.location || 'Depok, Jawa Barat'}
                      </Text>
                      <View style={styles.cardFooter}>
                        <View style={[styles.statusBadge, { backgroundColor: badge.bg }]}>
                          <Text style={[styles.statusText, { color: badge.text }]}>
                            {getStatusNameIndo(report.status)}
                          </Text>
                        </View>
                      </View>
                    </View>
                  </TouchableOpacity>
                );
              })
            )}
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
  },
  detailsHeader: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 12,
    borderWidth: 1,
    borderColor: '#F0EAF0',
    gap: 12,
    marginBottom: 20,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  greenDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#2ECC71',
    marginRight: 6,
  },
  detailIcon: {
    marginRight: 4,
  },
  detailText: {
    fontSize: 12,
    color: '#777777',
    fontWeight: '500',
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginBottom: 24,
  },
  statCard: {
    width: (width - 42) / 2, // 2 column layout
    backgroundColor: '#FCEEF3',
    borderRadius: 16,
    padding: 16,
    borderLeftWidth: 5,
    elevation: 1,
    shadowColor: '#000000',
    shadowOpacity: 0.02,
    shadowRadius: 3,
    shadowOffset: { width: 0, height: 1 },
  },
  statLabel: {
    fontSize: 12,
    color: '#DE5E96',
    fontWeight: '600',
  },
  statValue: {
    fontSize: 32,
    fontWeight: '900',
    color: '#2C3E50',
    marginTop: 6,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1E1E1E',
  },
  createButton: {
    backgroundColor: '#F7C6DC',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 12,
  },
  createButtonText: {
    fontSize: 12,
    color: '#D84B87',
    fontWeight: 'bold',
  },
  reportsContainer: {
    gap: 16,
  },
  emptyCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 30,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#F0EAF0',
    gap: 12,
  },
  emptyText: {
    fontSize: 14,
    color: '#999999',
  },
  reportCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#F0EAF0',
    elevation: 2,
    shadowColor: '#000000',
    shadowOpacity: 0.04,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 2 },
  },
  reportImage: {
    width: '100%',
    height: 180,
    resizeMode: 'cover',
  },
  reportContent: {
    padding: 16,
  },
  reportTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#111111',
    textTransform: 'capitalize',
  },
  reportDesc: {
    fontSize: 14,
    color: '#555555',
    marginTop: 4,
  },
  reportLoc: {
    fontSize: 12,
    color: '#777777',
    marginTop: 8,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: 12,
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  statusText: {
    fontSize: 12,
    fontWeight: 'bold',
  },
});
