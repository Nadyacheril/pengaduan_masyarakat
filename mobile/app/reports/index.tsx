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
} from 'react-native';
import { useRouter } from 'expo-router';
import SidebarLayout from '../../components/SidebarLayout';
import api from '../../services/api';
import { UPLOADS_URL } from '../../constants/config';
import { Ionicons } from '@expo/vector-icons';

interface Report {
  id: number;
  user_id: number;
  category_id: number;
  title: string;
  description: string;
  location: string;
  latitude: number;
  longitude: number;
  image: string | null;
  status: 'pending' | 'proses' | 'selesai' | 'ditolak';
  created_at: string;
  user_name?: string;
  user_email?: string;
}

export default function ReportsListScreen() {
  const router = useRouter();
  const [reports, setReports] = useState<Report[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    fetchReports();
  }, []);

  const fetchReports = async () => {
    setLoading(true);
    try {
      const res = await api.get('/reports');
      if (res.data) {
        setReports(res.data);
      }
    } catch (err) {
      console.log('Error fetching all reports:', err);
    } finally {
      setLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    try {
      const res = await api.get('/reports');
      if (res.data) {
        setReports(res.data);
      }
    } catch (err) {
      console.log('Error refreshing reports list:', err);
    } finally {
      setRefreshing(false);
    }
  };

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

  const formatDate = (dateStr: string) => {
    try {
      const d = new Date(dateStr);
      const day = d.getDate();
      const month = d.getMonth() + 1;
      const year = d.getFullYear();
      const hours = String(d.getHours()).padStart(2, '0');
      const minutes = String(d.getMinutes()).padStart(2, '0');
      return `${day}/${month}/${year}, ${hours}.${minutes}`;
    } catch (e) {
      return dateStr;
    }
  };

  return (
    <SidebarLayout title="Daftar Laporan" subtitle="Daftar semua pengaduan yang telah dibuat">
      {loading && !refreshing ? (
        <View style={styles.center}>
          <ActivityIndicator size="large" color="#E88EB2" />
        </View>
      ) : (
        <ScrollView
          contentContainerStyle={styles.scrollContainer}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={['#E88EB2']} />}
        >
          <View style={styles.listContainer}>
            {reports.length === 0 ? (
              <View style={styles.emptyCard}>
                <Ionicons name="document-text-outline" size={48} color="#CCCCCC" />
                <Text style={styles.emptyText}>Tidak ada pengaduan masyarakat.</Text>
              </View>
            ) : (
              reports.map((report) => {
                const badge = getStatusBadgeStyle(report.status);
                const imageUrl = report.image
                  ? { uri: `${UPLOADS_URL}/${report.image}` }
                  : require('../../assets/images/react-logo.png');

                return (
                  <View key={report.id} style={styles.reportCard}>
                    <Image source={imageUrl} style={styles.reportImage} />
                    <View style={styles.reportContent}>
                      
                      <View style={styles.titleRow}>
                        <Text style={styles.reportTitle}>{report.title}</Text>
                        <View style={[styles.statusBadge, { backgroundColor: badge.bg }]}>
                          <Text style={[styles.statusText, { color: badge.text }]}>
                            {getStatusNameIndo(report.status)}
                          </Text>
                        </View>
                      </View>

                      <Text style={styles.reportDesc}>: {report.description}</Text>
                      
                      <View style={styles.metaRow}>
                        <Text style={styles.metaText} numberOfLines={1}>
                          Pelapor: <Text style={styles.metaVal}>{report.user_name || 'Anonim'}</Text>
                        </Text>
                        <Text style={styles.metaText} numberOfLines={2}>
                          Alamat: <Text style={styles.metaVal}>{report.location || 'Depok, Jawa Barat'}</Text>
                        </Text>
                        <Text style={styles.metaText}>
                          Waktu: <Text style={styles.metaVal}>{formatDate(report.created_at)}</Text>
                        </Text>
                      </View>

                      <TouchableOpacity
                        onPress={() => router.push(`/reports/${report.id}` as any)}
                        style={styles.detailLink}
                      >
                        <Text style={styles.detailLinkText}>Lihat Detail →</Text>
                      </TouchableOpacity>

                    </View>
                  </View>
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
  listContainer: {
    gap: 20,
  },
  emptyCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#F0EAF0',
  },
  emptyText: {
    fontSize: 14,
    color: '#999999',
    marginTop: 10,
  },
  reportCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#F0EAF0',
    elevation: 3,
    shadowColor: '#000000',
    shadowOpacity: 0.05,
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
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  reportTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#111111',
    flex: 1,
    marginRight: 8,
    textTransform: 'capitalize',
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 10,
  },
  statusText: {
    fontSize: 11,
    fontWeight: 'bold',
  },
  reportDesc: {
    fontSize: 14,
    color: '#555555',
    lineHeight: 20,
    marginBottom: 12,
  },
  metaRow: {
    backgroundColor: '#FAFAF9',
    borderRadius: 16,
    padding: 12,
    gap: 4,
    marginBottom: 16,
  },
  metaText: {
    fontSize: 12,
    color: '#777777',
  },
  metaVal: {
    color: '#444444',
    fontWeight: '500',
  },
  detailLink: {
    alignSelf: 'flex-start',
  },
  detailLinkText: {
    fontSize: 14,
    color: '#DE5E96',
    fontWeight: 'bold',
  },
});
