import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  Image,
  Modal,
  TextInput,
} from 'react-native';
import { Screen } from '@/components/Screen';
import { FontAwesome6 } from '@expo/vector-icons';
import { useColorScheme } from 'react-native';
import { useSafeRouter } from '@/hooks/useSafeRouter';
import { LinearGradient } from 'expo-linear-gradient';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

interface Memory {
  id: string;
  title: string;
  content: string;
  date: string;
  imageUrl?: string;
  tags: string[];
}

interface PhotoAlbum {
  id: string;
  title: string;
  coverUrl: string;
  photoCount: number;
  latestDate: string;
}

interface TimeCapsule {
  id: string;
  title: string;
  recipient: string;
  openDate: string;
  status: '待开启' | '已开启';
}

export default function MemoryScreen() {
  const router = useSafeRouter();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const [activeTab, setActiveTab] = useState<'回忆录' | '相册' | '时光胶囊'>('回忆录');
  const [modalVisible, setModalVisible] = useState(false);
  const [newMemoryTitle, setNewMemoryTitle] = useState('');

  const backgroundColor = isDark ? '#1A1412' : '#FFF9F5';
  const surfaceColor = isDark ? '#2D2420' : '#FFFFFF';
  const textColor = isDark ? '#FFF9F5' : '#3D2914';
  const mutedColor = isDark ? '#A89080' : '#8B7355';

  const memories: Memory[] = [
    {
      id: '1',
      title: '我的知青岁月',
      content: '1968年，我响应号召去了东北农村插队。那里的冬天特别冷，但乡亲们对我们很好...',
      date: '2024-03-15',
      tags: ['知青', '东北', '青春'],
    },
    {
      id: '2',
      title: '与老伴的相识',
      content: '那是在1958年的春天，她穿着一条碎花裙子，站在工厂门口...',
      date: '2024-02-20',
      tags: ['爱情', '相识', '老伴'],
    },
    {
      id: '3',
      title: '第一次坐飞机',
      content: '1985年，单位组织去北京开会，这是我第一次坐飞机...',
      date: '2024-01-10',
      tags: ['旅行', '北京', '工作'],
    },
  ];

  const photoAlbums: PhotoAlbum[] = [
    {
      id: '1',
      title: '全家福',
      coverUrl: 'https://images.unsplash.com/photo-1511895426328-dc8714191300?w=400',
      photoCount: 28,
      latestDate: '2024-01-01',
    },
    {
      id: '2',
      title: '旅行相册',
      coverUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400',
      photoCount: 156,
      latestDate: '2023-10-15',
    },
    {
      id: '3',
      title: '老照片收藏',
      coverUrl: 'https://images.unsplash.com/photo-1508184964240-ee96bb9677a7?w=400',
      photoCount: 89,
      latestDate: '2022-05-20',
    },
    {
      id: '4',
      title: '孙辈成长记录',
      coverUrl: 'https://images.unsplash.com/photo-1476703993599-0035a21b17a9?w=400',
      photoCount: 234,
      latestDate: '2024-04-01',
    },
  ];

  const timeCapsules: TimeCapsule[] = [
    {
      id: '1',
      title: '给孙子的一封信',
      recipient: '张小明',
      openDate: '2030-01-01',
      status: '待开启',
    },
    {
      id: '2',
      title: '结婚50周年纪念',
      recipient: '全家',
      openDate: '2024-10-01',
      status: '已开启',
    },
    {
      id: '3',
      title: '人生感悟',
      recipient: '未来的自己',
      openDate: '2025-01-01',
      status: '待开启',
    },
  ];

  const tabs = ['回忆录', '相册', '时光胶囊'] as const;

  const renderMemories = () => (
    <View style={styles.sectionContent}>
      {/* 新建回忆录入口 */}
      <TouchableOpacity
        style={[styles.newMemoryCard, { backgroundColor: surfaceColor }]}
        onPress={() => setModalVisible(true)}
      >
        <LinearGradient
          colors={['#9B59B6', '#8E44AD']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.newMemoryGradient}
        >
          <View style={styles.newMemoryContent}>
            <View style={styles.newMemoryIcon}>
              <FontAwesome6 name="plus" size={24} color="#FFFFFF" />
            </View>
            <View>
              <Text style={styles.newMemoryTitle}>记录新回忆</Text>
              <Text style={styles.newMemorySubtitle}>AI引导您讲述人生故事</Text>
            </View>
          </View>
        </LinearGradient>
      </TouchableOpacity>

      {/* 回忆列表 */}
      {memories.map((memory) => (
        <TouchableOpacity
          key={memory.id}
          style={[styles.memoryCard, { backgroundColor: surfaceColor }]}
        >
          <View style={styles.memoryHeader}>
            <Text style={[styles.memoryTitle, { color: textColor }]}>{memory.title}</Text>
            <Text style={[styles.memoryDate, { color: mutedColor }]}>{memory.date}</Text>
          </View>
          <Text style={[styles.memoryContent, { color: mutedColor }]} numberOfLines={3}>
            {memory.content}
          </Text>
          <View style={styles.memoryTags}>
            {memory.tags.map((tag) => (
              <View key={tag} style={[styles.tag, { backgroundColor: 'rgba(155,89,182,0.12)' }]}>
                <Text style={[styles.tagText, { color: '#9B59B6' }]}>{tag}</Text>
              </View>
            ))}
          </View>
        </TouchableOpacity>
      ))}
    </View>
  );

  const renderPhotoAlbums = () => (
    <View style={styles.sectionContent}>
      {/* 新建相册入口 */}
      <TouchableOpacity
        style={[styles.newMemoryCard, { backgroundColor: surfaceColor }]}
      >
        <LinearGradient
          colors={['#E07B39', '#F39C12']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.newMemoryGradient}
        >
          <View style={styles.newMemoryContent}>
            <View style={styles.newMemoryIcon}>
              <FontAwesome6 name="camera" size={24} color="#FFFFFF" />
            </View>
            <View>
              <Text style={styles.newMemoryTitle}>上传老照片</Text>
              <Text style={styles.newMemorySubtitle}>珍藏珍贵记忆</Text>
            </View>
          </View>
        </LinearGradient>
      </TouchableOpacity>

      {/* 相册网格 */}
      <View style={styles.albumsGrid}>
        {photoAlbums.map((album) => (
          <TouchableOpacity
            key={album.id}
            style={[styles.albumCard, { backgroundColor: surfaceColor }]}
          >
            <Image source={{ uri: album.coverUrl }} style={styles.albumCover} />
            <View style={styles.albumInfo}>
              <Text style={[styles.albumTitle, { color: textColor }]} numberOfLines={1}>
                {album.title}
              </Text>
              <Text style={[styles.albumMeta, { color: mutedColor }]}>
                {album.photoCount}张照片
              </Text>
            </View>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );

  const renderTimeCapsules = () => (
    <View style={styles.sectionContent}>
      {/* 新建时光胶囊入口 */}
      <TouchableOpacity
        style={[styles.newMemoryCard, { backgroundColor: surfaceColor }]}
      >
        <LinearGradient
          colors={['#3498DB', '#2980B9']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.newMemoryGradient}
        >
          <View style={styles.newMemoryContent}>
            <View style={styles.newMemoryIcon}>
              <FontAwesome6 name="inbox" size={24} color="#FFFFFF" />
            </View>
            <View>
              <Text style={styles.newMemoryTitle}>创建时光胶囊</Text>
              <Text style={styles.newMemorySubtitle}>给未来的家人留言</Text>
            </View>
          </View>
        </LinearGradient>
      </TouchableOpacity>

      {/* 时光胶囊列表 */}
      {timeCapsules.map((capsule) => (
        <TouchableOpacity
          key={capsule.id}
          style={[styles.capsuleCard, { backgroundColor: surfaceColor }]}
        >
          <View style={styles.capsuleLeft}>
            <View
              style={[
                styles.capsuleIcon,
                {
                  backgroundColor:
                    capsule.status === '待开启' ? 'rgba(52,152,219,0.12)' : 'rgba(46,204,113,0.12)',
                },
              ]}
            >
              <FontAwesome6
                name="inbox"
                size={22}
                color={capsule.status === '待开启' ? '#3498DB' : '#2ECC71'}
              />
            </View>
          </View>
          <View style={styles.capsuleContent}>
            <Text style={[styles.capsuleTitle, { color: textColor }]}>{capsule.title}</Text>
            <Text style={[styles.capsuleRecipient, { color: mutedColor }]}>
              收件人：{capsule.recipient}
            </Text>
            <View style={styles.capsuleFooter}>
              <Text
                style={[
                  styles.capsuleDate,
                  { color: capsule.status === '待开启' ? '#3498DB' : '#2ECC71' },
                ]}
              >
                {capsule.status === '待开启'
                  ? `将于 ${capsule.openDate} 开启`
                  : `已于 ${capsule.openDate} 开启`}
              </Text>
              <View
                style={[
                  styles.capsuleStatus,
                  {
                    backgroundColor:
                      capsule.status === '待开启'
                        ? 'rgba(52,152,219,0.12)'
                        : 'rgba(46,204,113,0.12)',
                  },
                ]}
              >
                <Text
                  style={[
                    styles.capsuleStatusText,
                    { color: capsule.status === '待开启' ? '#3498DB' : '#2ECC71' },
                  ]}
                >
                  {capsule.status}
                </Text>
              </View>
            </View>
          </View>
        </TouchableOpacity>
      ))}
    </View>
  );

  return (
    <Screen>
      <View style={[styles.container, { backgroundColor }]}>
        {/* 顶部标题 */}
        <View style={[styles.header, { backgroundColor: surfaceColor }]}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
            <FontAwesome6 name="chevron-left" size={22} color={textColor} />
          </TouchableOpacity>
          <Text style={[styles.headerTitle, { color: textColor }]}>时光叙忆</Text>
          <TouchableOpacity style={styles.headerRight}>
            <FontAwesome6 name="share-nodes" size={20} color={textColor} />
          </TouchableOpacity>
        </View>

        {/* Tab切换 */}
        <View style={[styles.tabContainer, { backgroundColor: surfaceColor }]}>
          {tabs.map((tab) => (
            <TouchableOpacity
              key={tab}
              style={[
                styles.tab,
                activeTab === tab && { backgroundColor: '#9B59B6' },
              ]}
              onPress={() => setActiveTab(tab)}
            >
              <Text
                style={[
                  styles.tabText,
                  { color: activeTab === tab ? '#FFFFFF' : mutedColor },
                ]}
              >
                {tab}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* 内容区域 */}
        <ScrollView
          style={styles.content}
          contentContainerStyle={styles.contentContainer}
          showsVerticalScrollIndicator={false}
        >
          {activeTab === '回忆录' && renderMemories()}
          {activeTab === '相册' && renderPhotoAlbums()}
          {activeTab === '时光胶囊' && renderTimeCapsules()}
        </ScrollView>

        {/* 新建回忆录弹窗 */}
        <Modal
          visible={modalVisible}
          transparent
          animationType="slide"
          onRequestClose={() => setModalVisible(false)}
        >
          <View style={styles.modalOverlay}>
            <View style={[styles.modalContent, { backgroundColor: surfaceColor }]}>
              <View style={styles.modalHeader}>
                <Text style={[styles.modalTitle, { color: textColor }]}>新建回忆录</Text>
                <TouchableOpacity onPress={() => setModalVisible(false)}>
                  <FontAwesome6 name="xmark" size={20} color={mutedColor} />
                </TouchableOpacity>
              </View>
              <Text style={[styles.modalHint, { color: mutedColor }]}>
                给您的回忆起个标题吧，AI将引导您讲述完整的故事。
              </Text>
              <TextInput
                style={[
                  styles.modalInput,
                  { backgroundColor: isDark ? '#1A1412' : '#F5EDE6', color: textColor },
                ]}
                placeholder="例如：我的知青岁月"
                placeholderTextColor={mutedColor}
                value={newMemoryTitle}
                onChangeText={setNewMemoryTitle}
              />
              <TouchableOpacity
                style={[
                  styles.modalButton,
                  { backgroundColor: '#9B59B6' },
                  !newMemoryTitle.trim() && styles.modalButtonDisabled,
                ]}
                disabled={!newMemoryTitle.trim()}
              >
                <Text style={styles.modalButtonText}>开始讲述</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 50,
    paddingBottom: 16,
    paddingHorizontal: 20,
  },
  backButton: {
    padding: 8,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
  },
  headerRight: {
    padding: 8,
  },
  tabContainer: {
    flexDirection: 'row',
    marginHorizontal: 20,
    marginBottom: 16,
    padding: 4,
    borderRadius: 12,
  },
  tab: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    borderRadius: 8,
  },
  tabText: {
    fontSize: 15,
    fontWeight: '600',
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    paddingHorizontal: 20,
    paddingBottom: 120,
  },
  sectionContent: {},
  newMemoryCard: {
    borderRadius: 16,
    marginBottom: 16,
    overflow: 'hidden',
    shadowColor: '#3D2914',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  newMemoryGradient: {
    padding: 20,
  },
  newMemoryContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  newMemoryIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  newMemoryTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  newMemorySubtitle: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.85)',
    marginTop: 4,
  },
  memoryCard: {
    padding: 18,
    borderRadius: 16,
    marginBottom: 14,
    shadowColor: '#3D2914',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  memoryHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  memoryTitle: {
    fontSize: 17,
    fontWeight: '700',
    flex: 1,
  },
  memoryDate: {
    fontSize: 13,
  },
  memoryContent: {
    fontSize: 15,
    lineHeight: 22,
    marginBottom: 12,
  },
  memoryTags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  tag: {
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 12,
    marginRight: 8,
    marginBottom: 4,
  },
  tagText: {
    fontSize: 13,
    fontWeight: '500',
  },
  albumsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  albumCard: {
    width: (SCREEN_WIDTH - 56) / 2,
    borderRadius: 16,
    marginBottom: 16,
    overflow: 'hidden',
    shadowColor: '#3D2914',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  albumCover: {
    width: '100%',
    height: 120,
  },
  albumInfo: {
    padding: 12,
  },
  albumTitle: {
    fontSize: 15,
    fontWeight: '600',
    marginBottom: 4,
  },
  albumMeta: {
    fontSize: 13,
  },
  capsuleCard: {
    flexDirection: 'row',
    padding: 16,
    borderRadius: 16,
    marginBottom: 14,
    shadowColor: '#3D2914',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  capsuleLeft: {
    marginRight: 14,
  },
  capsuleIcon: {
    width: 50,
    height: 50,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  capsuleContent: {
    flex: 1,
  },
  capsuleTitle: {
    fontSize: 17,
    fontWeight: '700',
    marginBottom: 4,
  },
  capsuleRecipient: {
    fontSize: 14,
    marginBottom: 10,
  },
  capsuleFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  capsuleDate: {
    fontSize: 13,
    fontWeight: '500',
  },
  capsuleStatus: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 10,
  },
  capsuleStatusText: {
    fontSize: 12,
    fontWeight: '600',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 24,
    paddingBottom: 40,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '700',
  },
  modalHint: {
    fontSize: 15,
    lineHeight: 22,
    marginBottom: 20,
  },
  modalInput: {
    fontSize: 17,
    paddingHorizontal: 18,
    paddingVertical: 16,
    borderRadius: 16,
    marginBottom: 20,
  },
  modalButton: {
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: 'center',
  },
  modalButtonDisabled: {
    opacity: 0.5,
  },
  modalButtonText: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '700',
  },
});
