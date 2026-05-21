import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Image,
  FlatList,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { UPLOADS_URL } from '../constants/config';

interface User {
  id: number;
  name: string;
  avatar: string | null;
}

interface Comment {
  id: number;
  message: string;
  created_at: string;
  user: User;
  replies?: Comment[];
}

interface CommentSectionProps {
  comments: Comment[];
  onAddComment: (message: string, parentId?: number) => Promise<void>;
  currentUserId?: number;
}

export default function CommentSection({
  comments,
  onAddComment,
  currentUserId,
}: CommentSectionProps) {
  const [text, setText] = useState('');
  const [replyTo, setReplyTo] = useState<{ id: number; username: string } | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async () => {
    if (!text.trim()) return;
    setSubmitting(true);
    try {
      await onAddComment(text, replyTo?.id);
      setText('');
      setReplyTo(null);
    } catch (err) {
      console.log('Error adding comment:', err);
    } finally {
      setSubmitting(false);
    }
  };

  const formatDate = (dateStr: string) => {
    try {
      const d = new Date(dateStr);
      // Format to DD/MM/YYYY, HH.MM
      const day = String(d.getDate()).padStart(2, '0');
      const month = String(d.getMonth() + 1).padStart(2, '0');
      const year = d.getFullYear();
      const hours = String(d.getHours()).padStart(2, '0');
      const minutes = String(d.getMinutes()).padStart(2, '0');
      const seconds = String(d.getSeconds()).padStart(2, '0');
      return `${day}/${month}/${year}, ${hours}.${minutes}.${seconds}`;
    } catch (e) {
      return dateStr;
    }
  };

  const renderCommentNode = (comment: Comment, isReply = false) => {
    const avatarUrl = comment.user?.avatar
      ? { uri: `${UPLOADS_URL}/${comment.user.avatar}` }
      : require('../assets/images/react-logo.png');

    return (
      <View key={comment.id} style={[styles.commentNode, isReply && styles.replyNode]}>
        <View style={styles.commentHeader}>
          <View style={styles.authorContainer}>
            <View style={styles.avatarBorder}>
              <Image source={avatarUrl} style={styles.avatar} />
            </View>
            <Text style={styles.authorName}>{comment.user?.name || 'Anonim'}</Text>
          </View>
          <Text style={styles.dateText}>{formatDate(comment.created_at)}</Text>
        </View>

        <Text style={styles.messageText}>{comment.message}</Text>

        {!isReply && (
          <TouchableOpacity
            onPress={() => setReplyTo({ id: comment.id, username: comment.user?.name || 'Anonim' })}
            style={styles.replyButton}
          >
            <Text style={styles.replyButtonText}>Balas</Text>
          </TouchableOpacity>
        )}

        {/* Recursive Replies */}
        {comment.replies && comment.replies.length > 0 && (
          <View style={styles.repliesList}>
            {comment.replies.map((reply) => renderCommentNode(reply, true))}
          </View>
        )}
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.sectionHeader}>
        <Ionicons name="chatbubble-ellipses-outline" size={22} color="#1E1E1E" style={styles.headerIcon} />
        <Text style={styles.titleText}>Komentar ({comments.length})</Text>
      </View>

      {/* REPLY INDICATOR */}
      {replyTo && (
        <View style={styles.replyIndicator}>
          <Text style={styles.replyIndicatorText}>
            Membalas <Text style={styles.replyIndicatorUser}>@{replyTo.username}</Text>
          </Text>
          <TouchableOpacity onPress={() => setReplyTo(null)}>
            <Ionicons name="close-circle" size={18} color="#777777" />
          </TouchableOpacity>
        </View>
      )}

      {/* INPUT FORM */}
      <View style={styles.inputContainer}>
        <TextInput
          placeholder="Tulis komentar..."
          placeholderTextColor="#999"
          value={text}
          onChangeText={setText}
          style={styles.input}
          multiline
        />
        <TouchableOpacity
          onPress={handleSubmit}
          disabled={submitting || !text.trim()}
          style={[styles.sendButton, !text.trim() && styles.disabledSendButton]}
        >
          <Text style={styles.sendButtonText}>{submitting ? '...' : 'Kirim'}</Text>
        </TouchableOpacity>
      </View>

      {/* COMMENTS LIST */}
      <View style={styles.commentsList}>
        {comments.map((comment) => renderCommentNode(comment))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 24,
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 16,
    borderWidth: 1,
    borderColor: '#F0EAF0',
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  headerIcon: {
    marginRight: 8,
  },
  titleText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1E1E1E',
  },
  replyIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FCEEF3',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    marginBottom: 8,
  },
  replyIndicatorText: {
    fontSize: 13,
    color: '#DE5E96',
  },
  replyIndicatorUser: {
    fontWeight: 'bold',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#EAEAEA',
    borderRadius: 16,
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: '#FAF5F8',
    marginBottom: 20,
  },
  input: {
    flex: 1,
    fontSize: 14,
    color: '#333333',
    maxHeight: 100,
    paddingVertical: 4,
  },
  sendButton: {
    backgroundColor: '#E88EB2',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 12,
    marginLeft: 8,
  },
  disabledSendButton: {
    opacity: 0.6,
  },
  sendButtonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 14,
  },
  commentsList: {
    marginTop: 8,
  },
  commentNode: {
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#F5EFF5',
    paddingVertical: 16,
  },
  replyNode: {
    backgroundColor: '#FAF7FA',
    borderRadius: 16,
    padding: 12,
    marginTop: 8,
    borderBottomWidth: 0,
  },
  commentHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  authorContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatarBorder: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: '#E88EB2',
    overflow: 'hidden',
    marginRight: 8,
  },
  avatar: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  authorName: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333333',
  },
  dateText: {
    fontSize: 11,
    color: '#999999',
  },
  messageText: {
    fontSize: 14,
    color: '#555555',
    lineHeight: 20,
    paddingLeft: 4,
  },
  replyButton: {
    marginTop: 8,
    alignSelf: 'flex-start',
    paddingHorizontal: 4,
  },
  replyButtonText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#DE5E96',
  },
  repliesList: {
    paddingLeft: 16,
    marginTop: 8,
  },
});
