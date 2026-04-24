import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  Image,
  TextInput,
} from 'react-native';
import { Screen } from '@/components/Screen';
import { FontAwesome6 } from '@expo/vector-icons';
import { useColorScheme } from 'react-native';
import { useSafeRouter } from '@/hooks/useSafeRouter';
import { LinearGradient } from 'expo-linear-gradient';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

interface FamilyMember {
  id: string;
  name: string;
  avatarUrl: string;
  relationship: string;
  lastActive: string;
  isOnline: boolean;
}

interface Message {
  id: string;
  senderId: string;
  senderName: string;
  content: string;
  time: string;
  type: 'text' | 'image' | 'voice';
  isFromMe: boolean;
}

interface WeeklyReport {
  id: string;
  week: string;
  date: string;
  emotionScore: number;
  activityScore: number;
  sleepQuality: string;
  summary: string;
}

export default function FamilyScreen() {
  const router = useSafeRouter();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const [activeTab, setActiveTab] = useState<'家庭' | '周报' | '留言'>('家庭');
  const [messageText, setMessageText] = useState('');

  const backgroundColor = isDark ? '#1A1412' : '#FFF9F5';
  const surfaceColor = isDark ? '#2D2420' : '#FFFFFF';
  const textColor = isDark ? '#FFF9F5' : '#3D2914';
  const mutedColor = isDark ? '#A89080' : '#8B7355';

  const familyMembers: FamilyMember[] = [
    {
      id: '1',
      name: '儿子 张明',
      avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200',
      relationship: '儿子',
      lastActive: '刚刚',
      isOnline: true,
    },
    {
      id: '2',
      name: '女儿 张华',
      avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200',
      relationship: '女儿',
      lastActive: '5分钟前',
      isOnline: true,
    },
    {
      id: '3',
      name: '孙子 小明',
      avatarUrl: 'https://images.unsplash.com/photo-1518152006812-edab29b069ac?w=200',
      relationship: '孙子',
      lastActive: '1小时前',
      isOnline: false,
    },
  ];

  const messages: Message[] = [
    {
      id: '1',
      senderId: '1',
      senderName: '儿子',
      content: '爸，今天身体怎么样？',
      time: '09:30',
      type: 'text',
      isFromMe: false,
    },
    {
      id: '2',
      senderId: 'me',
      senderName: '我',
      content: '挺好的，今天天气不错，出门散了步',
      time: '09:35',
      type: 'text',
      isFromMe: true,
    },
    {
      id: '3',
      senderId: '2',
      senderName: '女儿',
      content: '爷爷，周末我们来看您！',
      time: '10:00',
      type: 'text',
      isFromMe: false,
    },
    {
      id: '4',
      senderId: 'me',
      senderName: '我',
      content: '太好了！想你们了',
      time: '10:05',
      type: 'text',
      isFromMe: true,
    },
  ];

  const weeklyReport: WeeklyReport = {
    id: '1',
    week: '第42周',
    date: '2024-10-14 至 2024-10-20',
    emotionScore: 85,
    activityScore: 78,
    sleepQuality: '良好',
    summary: '本周整体状态良好，情绪稳定，积极参与社区活动。与家人保持密切联系。',
  };

  const tabs = ['家庭', '周报', '留言'] as const;

  const renderFamilyTab = () => (
    <View style={styles.tabContent}>
      {/* 家庭成员列表 */}
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: textColor }]}>我的家人</Text>
        {familyMembers.map((member) => (
          <TouchableOpacity
            key={member.id}
            style={[styles.memberCard, { backgroundColor: surfaceColor }]}
          >
            <View style={styles.memberAvatar}>
              <Image source={{ uri: member.avatarUrl }} style={styles.avatar} />
              {member.isOnline && <View style={styles.onlineIndicator} />}
            </View>
            <View style={styles.memberInfo}>
              <Text style={[styles.memberName, { color: textColor }]}>{member.name}</Text>
              <Text style={[styles.memberRelation, { color: mutedColor }]}>
                {member.relationship}
              </Text>
            </View>
            <View style={styles.memberActions}>
              <TouchableOpacity style={[styles.actionBtn, { backgroundColor: 'rgba(46,204,113,0.12)' }]}>
                <FontAwesome6 name="phone" size={18} color="#2ECC71" />
              </TouchableOpacity>
              <TouchableOpacity style={[styles.actionBtn, { backgroundColor: 'rgba(52,152,219,0.12)' }]}>
                <FontAwesome6 name="video" size={18} color="#3498DB" />
              </TouchableOpacity>
            </View>
          </TouchableOpacity>
        ))}
      </View>

      {/* 快捷功能 */}
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: textColor }]}>快捷功能</Text>
        <View style={styles.quickActions}>
          <TouchableOpacity style={[styles.quickAction, { backgroundColor: surfaceColor }]}>
            <View style={[styles.quickIcon, { backgroundColor: 'rgba(231,123,57,0.12)' }]}>
              <FontAwesome6 name="paper-plane" size={22} color="#E07B39" />
            </View>
            <Text style={[styles.quickText, { color: textColor }]}>发送消息</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.quickAction, { backgroundColor: surfaceColor }]}>
            <View style={[styles.quickIcon, { backgroundColor: 'rgba(155,89,182,0.12)' }]}>
              <FontAwesome6 name="images" size={22} color="#9B59B6" />
            </View>
            <Text style={[styles.quickText, { color: textColor }]}>分享照片</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.quickAction, { backgroundColor: surfaceColor }]}>
            <View style={[styles.quickIcon, { backgroundColor: 'rgba(78,205,196,0.12)' }]}>
              <FontAwesome6 name="inbox" size={22} color="#4ECDC4" />
            </View>
            <Text style={[styles.quickText, { color: textColor }]}>时光胶囊</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* 社区服务入口 */}
      <View style={styles.section}>
        <TouchableOpacity style={[styles.communityCard, { backgroundColor: surfaceColor }]}>
          <LinearGradient
            colors={['#3498DB', '#2980B9']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.communityGradient}
          >
            <View style={styles.communityContent}>
              <View>
                <Text style={styles.communityTitle}>社区便民服务</Text>
                <Text style={styles.communitySubtitle}>助餐预约 · 上门服务 · 活动报名</Text>
              </View>
              <FontAwesome6 name="chevron-right" size={20} color="rgba(255,255,255,0.7)" />
            </View>
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </View>
  );

  const renderWeeklyReportTab = () => (
    <View style={styles.tabContent}>
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: textColor }]}>本周健康周报</Text>
        <View style={[styles.reportCard, { backgroundColor: surfaceColor }]}>
          <View style={styles.reportHeader}>
            <Text style={[styles.reportWeek, { color: textColor }]}>{weeklyReport.week}</Text>
            <Text style={[styles.reportDate, { color: mutedColor }]}>{weeklyReport.date}</Text>
          </View>

          <View style={styles.scoreCards}>
            <View style={[styles.scoreCard, { backgroundColor: 'rgba(46,204,113,0.1)' }]}>
              <Text style={[styles.scoreValue, { color: '#2ECC71' }]}>{weeklyReport.emotionScore}</Text>
              <Text style={[styles.scoreLabel, { color: mutedColor }]}>情绪指数</Text>
            </View>
            <View style={[styles.scoreCard, { backgroundColor: 'rgba(78,205,196,0.1)' }]}>
              <Text style={[styles.scoreValue, { color: '#4ECDC4' }]}>{weeklyReport.activityScore}</Text>
              <Text style={[styles.scoreLabel, { color: mutedColor }]}>活动指数</Text>
            </View>
            <View style={[styles.scoreCard, { backgroundColor: 'rgba(155,89,182,0.1)' }]}>
              <Text style={[styles.scoreValue, { color: '#9B59B6' }]}>{weeklyReport.sleepQuality}</Text>
              <Text style={[styles.scoreLabel, { color: mutedColor }]}>睡眠质量</Text>
            </View>
          </View>

          <View style={styles.reportSummary}>
            <Text style={[styles.summaryTitle, { color: textColor }]}>AI智能分析</Text>
            <Text style={[styles.summaryText, { color: mutedColor }]}>
              {weeklyReport.summary}
            </Text>
          </View>

          <TouchableOpacity style={styles.shareButton}>
            <FontAwesome6 name="share-nodes" size={16} color="#FFFFFF" />
            <Text style={styles.shareButtonText}>分享给家人</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* 历史周报 */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: textColor }]}>历史周报</Text>
          <TouchableOpacity>
            <Text style={styles.moreLink}>查看全部</Text>
          </TouchableOpacity>
        </View>
        {[1, 2, 3].map((item) => (
          <TouchableOpacity
            key={item}
            style={[styles.historyCard, { backgroundColor: surfaceColor }]}
          >
            <View style={styles.historyInfo}>
              <Text style={[styles.historyTitle, { color: textColor }]}>第{41 - item + 1}周</Text>
              <Text style={[styles.historyDate, { color: mutedColor }]}>
                {item}周前
              </Text>
            </View>
            <FontAwesome6 name="chevron-right" size={18} color={mutedColor} />
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );

  const renderMessageTab = () => (
    <View style={styles.tabContent}>
      {/* 消息列表 */}
      <ScrollView style={styles.messageList} showsVerticalScrollIndicator={false}>
        {messages.map((msg) => (
          <View
            key={msg.id}
            style={[
              styles.messageRow,
              msg.isFromMe ? styles.myMessageRow : styles.theirMessageRow,
            ]}
          >
            {!msg.isFromMe && (
              <View style={[styles.msgAvatar, { backgroundColor: '#E07B39' }]}>
                <Text style={styles.msgAvatarText}>
                  {msg.senderName.charAt(0)}
                </Text>
              </View>
            )}
            <View
              style={[
                styles.messageBubble,
                {
                  backgroundColor: msg.isFromMe ? '#E07B39' : surfaceColor,
                },
              ]}
            >
              <Text
                style={[
                  styles.messageContent,
                  { color: msg.isFromMe ? '#FFFFFF' : textColor },
                ]}
              >
                {msg.content}
              </Text>
              <Text
                style={[
                  styles.messageTime,
                  { color: msg.isFromMe ? 'rgba(255,255,255,0.7)' : mutedColor },
                ]}
              >
                {msg.time}
              </Text>
            </View>
            {msg.isFromMe && (
              <View style={[styles.msgAvatar, { backgroundColor: '#4ECDC4' }]}>
                <FontAwesome6 name="user" size={14} color="#FFFFFF" />
              </View>
            )}
          </View>
        ))}
      </ScrollView>

      {/* 输入区域 */}
      <View style={[styles.inputArea, { backgroundColor: surfaceColor }]}>
        <TouchableOpacity style={[styles.attachBtn, { backgroundColor: isDark ? '#1A1412' : '#F5EDE6' }]}>
          <FontAwesome6 name="image" size={22} color={mutedColor} />
        </TouchableOpacity>
        <View style={[styles.textInputWrapper, { backgroundColor: isDark ? '#1A1412' : '#F5EDE6' }]}>
          <TextInput
            style={[styles.textInput, { color: textColor }]}
            placeholder="输入消息..."
            placeholderTextColor={mutedColor}
            value={messageText}
            onChangeText={setMessageText}
            multiline
          />
        </View>
        <TouchableOpacity
          style={[
            styles.sendBtn,
            { backgroundColor: messageText.trim() ? '#E07B39' : 'rgba(224,123,57,0.3)' },
          ]}
        >
          <FontAwesome6 name="paper-plane" size={18} color="#FFFFFF" />
        </TouchableOpacity>
      </View>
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
          <Text style={[styles.headerTitle, { color: textColor }]}>家庭互动</Text>
          <TouchableOpacity style={styles.headerRight}>
            <FontAwesome6 name="gear" size={20} color={textColor} />
          </TouchableOpacity>
        </View>

        {/* Tab切换 */}
        <View style={[styles.tabContainer, { backgroundColor: surfaceColor }]}>
          {tabs.map((tab) => (
            <TouchableOpacity
              key={tab}
              style={[styles.tab, activeTab === tab && { backgroundColor: '#E07B39' }]}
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
        <View style={styles.content}>
          {activeTab === '家庭' && renderFamilyTab()}
          {activeTab === '周报' && renderWeeklyReportTab()}
          {activeTab === '留言' && renderMessageTab()}
        </View>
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
  tabContent: {
    paddingHorizontal: 20,
  },
  section: {
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 14,
  },
  moreLink: {
    fontSize: 15,
    color: '#E07B39',
    fontWeight: '500',
  },
  memberCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 16,
    marginBottom: 12,
    shadowColor: '#3D2914',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  memberAvatar: {
    position: 'relative',
    marginRight: 14,
  },
  avatar: {
    width: 52,
    height: 52,
    borderRadius: 26,
  },
  onlineIndicator: {
    position: 'absolute',
    bottom: 2,
    right: 2,
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: '#2ECC71',
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  memberInfo: {
    flex: 1,
  },
  memberName: {
    fontSize: 17,
    fontWeight: '700',
    marginBottom: 4,
  },
  memberRelation: {
    fontSize: 14,
  },
  memberActions: {
    flexDirection: 'row',
  },
  actionBtn: {
    width: 42,
    height: 42,
    borderRadius: 21,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 10,
  },
  quickActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  quickAction: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 20,
    paddingHorizontal: 10,
    borderRadius: 16,
    marginHorizontal: 4,
    shadowColor: '#3D2914',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  quickIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  quickText: {
    fontSize: 14,
    fontWeight: '600',
  },
  communityCard: {
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#3D2914',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  communityGradient: {
    padding: 18,
  },
  communityContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  communityTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  communitySubtitle: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.85)',
  },
  reportCard: {
    borderRadius: 16,
    padding: 20,
    shadowColor: '#3D2914',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  reportHeader: {
    marginBottom: 20,
  },
  reportWeek: {
    fontSize: 22,
    fontWeight: '800',
    marginBottom: 4,
  },
  reportDate: {
    fontSize: 14,
  },
  scoreCards: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  scoreCard: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 8,
    borderRadius: 14,
    marginHorizontal: 4,
  },
  scoreValue: {
    fontSize: 24,
    fontWeight: '800',
    marginBottom: 6,
  },
  scoreLabel: {
    fontSize: 13,
  },
  reportSummary: {
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#F0E6DC',
    marginBottom: 20,
  },
  summaryTitle: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 10,
  },
  summaryText: {
    fontSize: 15,
    lineHeight: 22,
  },
  shareButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#E07B39',
    paddingVertical: 14,
    borderRadius: 14,
  },
  shareButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 10,
  },
  historyCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    borderRadius: 14,
    marginBottom: 10,
    shadowColor: '#3D2914',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  historyInfo: {},
  historyTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  historyDate: {
    fontSize: 13,
  },
  messageList: {
    flex: 1,
    paddingHorizontal: 20,
  },
  messageRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    marginBottom: 14,
  },
  myMessageRow: {
    justifyContent: 'flex-end',
  },
  theirMessageRow: {
    justifyContent: 'flex-start',
  },
  msgAvatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 8,
  },
  msgAvatarText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  messageBubble: {
    maxWidth: SCREEN_WIDTH * 0.65,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 18,
  },
  messageContent: {
    fontSize: 16,
    lineHeight: 22,
  },
  messageTime: {
    fontSize: 11,
    marginTop: 4,
    alignSelf: 'flex-end',
  },
  inputArea: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    paddingHorizontal: 16,
    paddingVertical: 12,
    paddingBottom: 30,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    shadowColor: '#3D2914',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 5,
  },
  attachBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  textInputWrapper: {
    flex: 1,
    borderRadius: 22,
    paddingHorizontal: 16,
    paddingVertical: 10,
    maxHeight: 100,
  },
  textInput: {
    fontSize: 16,
    lineHeight: 22,
    maxHeight: 80,
  },
  sendBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 10,
  },
});
