import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
  RefreshControl,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import SidebarLayout from '../../components/SidebarLayout';
import MapComponent from '../../components/MapComponent';
import StarRating from '../../components/StarRating';
import CommentSection from '../../components/CommentSection';
import api from '../../services/api';
import { UPLOADS_URL } from '../../constants/config';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface ReportDetail {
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
  assigned_team: string | null;
  dispatched_at: string | null;
  dispatch_note: string | null;
  rating: number | null;
  created_at: string;
  user_name: string;
  user_email: string;
}

export default function ReportDetailScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const [report, setReport] = useState<ReportDetail | null>(null);
  const [comments, setComments] = useState<any[]>([]);
  const [currentUserId, setCurrentUserId] = useState<number | undefined>(undefined);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    if (id) {
      loadData();
    }
  }, [id]);

  const loadData = async () => {
    setLoading(true);
    try {
      const storedUser = await AsyncStorage.getItem('user');
      if (storedUser) {
        const u = JSON.parse(storedUser);
        setCurrentUserId(u.id);
      }
      await fetchReportAndComments();
    } catch (err) {
      console.log('Error loading details:', err);
    } finally {
      setLoading(false);
    }
  };

  const fetchReportAndComments = async () => {
    try {
      const [reportRes, commentsRes] = await Promise.all([
        api.get(`/reports/${id}`),
        api.get(`/comments/${id}`),
      ]);
      if (reportRes.data) {
        setReport(reportRes.data);
      }
      if (commentsRes.data) {
        setComments(commentsRes.data);
      }
    } catch (err) {
      console.log('Error fetching report/comments:', err);
    }
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    await fetchReportAndComments();
    setRefreshing(false);
  };

  const handleRatingChange = async (ratingVal: number) => {
    try {
      await api.put(`/reports/rating/${id}`, { rating: ratingVal });
      // Update local state rating
      if (report) {
        setReport({ ...report, rating: ratingVal });
      }
      Alert.alert('Sukses', 'Rating berhasil disimpan');
    } catch (err) {
      console.log('Error submitting rating:', err);
      Alert.alert('Gagal', 'Gagal mengirimkan rating');
    }
  };

  const handleAddComment = async (messageText: string, parentId?: number) => {
    try {
      const res = await api.post(`/comments/${id}`, {
        message: messageText,
        parent_id: parentId,
      });
      if (res.data) {
        // Refetch all comments to build fresh nested tree
        const commentsRes = await api.get(`/comments/${id}`);
        if (commentsRes.data) {
          setComments(commentsRes.data);
        }
      }
    } catch (err) {
      console.log('Error sending comment:', err);
      Alert.alert('Gagal', 'Tidak dapat mengirimkan komentar');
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

  if (loading && !refreshing) {
    return (
      <SidebarLayout title="Detail Laporan">
        <View style={styles.center}>
          <ActivityIndicator size="large" color="#E88EB2" />
        </View>
      </SidebarLayout>
    );
  }

  if (!report) {
    return (
      <SidebarLayout title="Detail Laporan">
        <View style={styles.center}>
          <Text style={styles.errorText}>Laporan tidak ditemukan.</Text>
          <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
            <Text style={styles.backButtonText}>Kembali</Text>
          </TouchableOpacity>
        </View>
      </SidebarLayout>
    );
  }

  const imageUrl = report.image
    ? { uri: `${UPLOADS_URL}/${report.image}` }
    : require('../../assets/images/react-logo.png');

  return (
    <SidebarLayout title={report.title}>
      <ScrollView
        contentContainerStyle={styles.scrollContainer}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={handleRefresh} colors={['#E88EB2']} />}
      >
        {/* GRADIENT HEADER BOX */}
        <LinearGradient
          colors={['#E83E7E', '#4CAF7E']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.gradientHeader}
        >
          <Text style={styles.headerTitle}>{report.title}</Text>
          <Text style={styles.headerSubtitle}>{report.location || 'Depok, Jawa Barat'}</Text>
          <Text style={styles.headerTime}>{formatDate(report.created_at)}</Text>
        </LinearGradient>

        <View style={styles.contentContainer}>
          {/* SENDER INFO */}
          <Text style={styles.reporterText}>
            Pelapor: <Text style={styles.reporterName}>{report.user_name || 'Anonim'}</Text>
          </Text>

          {/* DESCRIPTION */}
          <Text style={styles.description}>{report.description}</Text>

          {/* REPORT IMAGE */}
          <Image source={imageUrl} style={styles.reportImage} />

          {/* MAP */}
          {/* <View style={styles.mapContainer}>
            <Text style={styles.sectionHeading}>📍 Peta Lokasi</Text>
            <MapComponent
              latitude={Number(report.latitude) || -6.4025}
              longitude={Number(report.longitude) || 106.7942}
              interactive={false}
            />
          </View> */}

          {/* ASSIGNMENT INFO */}
          <View style={styles.assignmentCard}>
            <Text style={styles.assignmentTitle}>Informasi Penugasan</Text>
            
            <View style={styles.assignmentRow}>
              <Text style={styles.assignmentLabel}>Tim:</Text>
              <Text style={styles.assignmentVal}>{report.assigned_team || 'Belum ditugaskan'}</Text>
            </View>

            <View style={styles.assignmentRow}>
              <Text style={styles.assignmentLabel}>Waktu:</Text>
              <Text style={styles.assignmentVal}>
                {report.dispatched_at ? formatDate(report.dispatched_at) : '-'}
              </Text>
            </View>

            <View style={styles.assignmentRow}>
              <Text style={styles.assignmentLabel}>Keterangan:</Text>
              <Text style={styles.assignmentVal}>{report.dispatch_note || '-'}</Text>
            </View>

            <View style={styles.ratingSection}>
              <Text style={styles.ratingLabel}>Beri Penilaian</Text>
              <StarRating
                rating={report.rating || 0}
                onRatingChange={handleRatingChange}
                interactive={true}
                size={28}
              />
            </View>
          </View>

          {/* COMMENT SECTION */}
          <CommentSection
            comments={comments}
            onAddComment={handleAddComment}
            currentUserId={currentUserId}
          />

        </View>
      </ScrollView>
    </SidebarLayout>
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorText: {
    fontSize: 16,
    color: '#777777',
    marginBottom: 16,
  },
  backButton: {
    backgroundColor: '#E88EB2',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 12,
  },
  backButtonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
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
    textTransform: 'capitalize',
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#F9F9F9',
    marginTop: 8,
    lineHeight: 20,
  },
  headerTime: {
    fontSize: 12,
    color: '#EFEFEF',
    marginTop: 6,
  },
  contentContainer: {
    padding: 16,
  },
  reporterText: {
    fontSize: 13,
    color: '#777777',
    marginBottom: 12,
  },
  reporterName: {
    fontWeight: 'bold',
    color: '#333333',
  },
  description: {
    fontSize: 16,
    color: '#444444',
    lineHeight: 24,
    marginBottom: 20,
  },
  reportImage: {
    width: '100%',
    height: 250,
    borderRadius: 24,
    resizeMode: 'cover',
    marginBottom: 24,
  },
  mapContainer: {
    marginBottom: 24,
    gap: 10,
  },
  sectionHeading: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1E1E1E',
  },
  assignmentCard: {
    backgroundColor: '#F5F5F5',
    borderRadius: 24,
    padding: 16,
    borderWidth: 1,
    borderColor: '#EAEAEA',
    gap: 12,
    marginBottom: 24,
  },
  assignmentTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1E1E1E',
    borderBottomWidth: 1,
    borderBottomColor: '#EAEAEA',
    paddingBottom: 8,
  },
  assignmentRow: {
    flexDirection: 'row',
  },
  assignmentLabel: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#555555',
    width: 90,
  },
  assignmentVal: {
    fontSize: 14,
    color: '#333333',
    flex: 1,
  },
  ratingSection: {
    marginTop: 10,
    borderTopWidth: 1,
    borderTopColor: '#EAEAEA',
    paddingTop: 12,
    gap: 8,
  },
  ratingLabel: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#1E1E1E',
  },
});
