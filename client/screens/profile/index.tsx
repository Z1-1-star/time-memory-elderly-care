import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Switch,
  Alert,
} from 'react-native';
import { Screen } from '@/components/Screen';
import { FontAwesome6 } from '@expo/vector-icons';
import { useColorScheme } from 'react-native';
import { useSafeRouter } from '@/hooks/useSafeRouter';
import { LinearGradient } from 'expo-linear-gradient';

interface SettingItem {
  id: string;
  icon: string;
  iconColor: string;
  title: string;
  subtitle?: string;
  type: 'navigate' | 'switch' | 'value';
  value?: boolean | string;
  onToggle?: () => void;
  onPress?: () => void;
}

interface MenuItem {
  id: string;
  icon: string;
  iconColor: string;
  title: string;
  badge?: string;
  onPress?: () => void;
}

export default function ProfileScreen() {
  const router = useSafeRouter();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [reminderEnabled, setReminderEnabled] = useState(true);
  const [familyNotifyEnabled, setFamilyNotifyEnabled] = useState(true);

  const backgroundColor = isDark ? '#1A1412' : '#FFF9F5';
  const surfaceColor = isDark ? '#2D2420' : '#FFFFFF';
  const textColor = isDark ? '#FFF9F5' : '#3D2914';
  const mutedColor = isDark ? '#A89080' : '#8B7355';

  const userInfo = {
    name: '张爷爷',
    age: 78,
    phone: '138****5678',
    joinDate: '2023-01-15',
    healthLevel: '良好',
  };

  const settings = [
    {
      id: '1',
      icon: 'microphone',
      iconColor: '#E07B39',
      title: '语音对话',
      subtitle: '开启后支持语音输入',
      type: 'switch' as const,
      value: voiceEnabled,
      onToggle: () => setVoiceEnabled(v => !v),
    },
    {
      id: '2',
      icon: 'bell',
      iconColor: '#4ECDC4',
      title: '用药提醒',
      subtitle: '按时提醒服药',
      type: 'switch' as const,
      value: reminderEnabled,
      onToggle: () => setReminderEnabled(v => !v),
    },
    {
      id: '3',
      icon: 'users',
      iconColor: '#3498DB',
      title: '家人通知',
      subtitle: '接收家人消息推送',
      type: 'switch' as const,
      value: familyNotifyEnabled,
      onToggle: () => setFamilyNotifyEnabled(v => !v),
    },
    {
      id: '4',
      icon: 'font',
      iconColor: '#9B59B6',
      title: '字体大小',
      subtitle: '大',
      type: 'navigate' as const,
      onPress: () => Alert.alert('提示', '字体大小设置'),
    },
    {
      id: '5',
      icon: 'volume-up',
      iconColor: '#F39C12',
      title: '语音播报',
      subtitle: 'AI对话自动朗读',
      type: 'switch' as const,
      value: true,
    },
  ];

  const menuItems = [
    {
      id: '1',
      icon: 'user-pen',
      iconColor: '#E07B39',
      title: '个人信息',
      onPress: () => Alert.alert('提示', '功能开发中'),
    },
    {
      id: '2',
      icon: 'shield-halved',
      iconColor: '#4ECDC4',
      title: '隐私设置',
      onPress: () => Alert.alert('提示', '功能开发中'),
    },
    {
      id: '3',
      icon: 'headset',
      iconColor: '#3498DB',
      title: '帮助与反馈',
      badge: '1',
      onPress: () => Alert.alert('提示', '功能开发中'),
    },
    {
      id: '4',
      icon: 'file-contract',
      iconColor: '#9B59B6',
      title: '用户协议',
      onPress: () => Alert.alert('提示', '功能开发中'),
    },
    {
      id: '5',
      icon: 'circle-info',
      iconColor: '#F39C12',
      title: '关于我们',
      onPress: () => Alert.alert('提示', '功能开发中'),
    },
    {
      id: '6',
      icon: 'phone',
      iconColor: '#2ECC71',
      title: '联系客服',
      onPress: () => Alert.alert('提示', '功能开发中'),
    },
  ];

  const handleLogout = () => {
    Alert.alert(
      '退出登录',
      '确定要退出登录吗？',
      [
        { text: '取消', style: 'cancel' },
        {
          text: '确定',
          style: 'destructive',
          onPress: () => {
            // 处理退出登录
          },
        },
      ]
    );
  };

  const renderHeader = () => (
    <View style={[styles.header, { backgroundColor: surfaceColor }]}>
      <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
        <FontAwesome6 name="chevron-left" size={22} color={textColor} />
      </TouchableOpacity>
      <Text style={[styles.headerTitle, { color: textColor }]}>我的</Text>
      <TouchableOpacity style={styles.headerRight}>
        <FontAwesome6 name="gear" size={20} color={textColor} />
      </TouchableOpacity>
    </View>
  );

  const renderUserCard = () => (
    <View style={[styles.userCard, { backgroundColor: surfaceColor }]}>
      <LinearGradient
        colors={['#E07B39', '#F39C12']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.userGradient}
      >
        <View style={styles.userInfo}>
          <View style={styles.userAvatar}>
            <FontAwesome6 name="heart" size={36} color="#FFFFFF" />
          </View>
          <View style={styles.userDetails}>
            <Text style={styles.userName}>{userInfo.name}</Text>
            <Text style={styles.userMeta}>
              {userInfo.age}岁 · {userInfo.phone}
            </Text>
            <View style={styles.userTags}>
              <View style={styles.userTag}>
                <FontAwesome6 name="heart" size={12} color="#FFFFFF" />
                <Text style={styles.userTagText}>健康{userInfo.healthLevel}</Text>
              </View>
              <View style={styles.userTag}>
                <FontAwesome6 name="calendar" size={12} color="#FFFFFF" />
                <Text style={styles.userTagText}>
                  使用{getDaysSinceJoin(userInfo.joinDate)}天
                </Text>
              </View>
            </View>
          </View>
          <TouchableOpacity style={styles.editButton}>
            <FontAwesome6 name="pencil" size={16} color="#E07B39" />
          </TouchableOpacity>
        </View>
      </LinearGradient>
    </View>
  );

  const getDaysSinceJoin = (joinDate: string): number => {
    const join = new Date(joinDate);
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - join.getTime());
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  };

  const renderSettings = () => (
    <View style={styles.section}>
      <Text style={[styles.sectionTitle, { color: textColor }]}>偏好设置</Text>
      <View style={[styles.settingsCard, { backgroundColor: surfaceColor }]}>
        {settings.map((item, index) => (
          <View key={item.id}>
            <TouchableOpacity
              style={styles.settingItem}
              onPress={item.type === 'navigate' ? item.onPress : undefined}
              disabled={item.type === 'switch'}
            >
              <View style={[styles.settingIcon, { backgroundColor: `${item.iconColor}15` }]}>
                <FontAwesome6 name={item.icon as any} size={18} color={item.iconColor} />
              </View>
              <View style={styles.settingInfo}>
                <Text style={[styles.settingTitle, { color: textColor }]}>{item.title}</Text>
                {item.subtitle && (
                  <Text style={[styles.settingSubtitle, { color: mutedColor }]}>
                    {item.subtitle}
                  </Text>
                )}
              </View>
              {item.type === 'switch' && item.onToggle && (
                <Switch
                  value={item.value as boolean}
                  onValueChange={() => item.onToggle?.()}
                  trackColor={{ false: '#E8E0D8', true: '#E07B39' }}
                  thumbColor="#FFFFFF"
                />
              )}
              {item.type === 'navigate' && (
                <FontAwesome6 name="chevron-right" size={16} color={mutedColor} />
              )}
            </TouchableOpacity>
            {index < settings.length - 1 && (
              <View style={[styles.settingDivider, { backgroundColor: isDark ? '#3D3028' : '#F0E6DC' }]} />
            )}
          </View>
        ))}
      </View>
    </View>
  );

  const renderMenu = () => (
    <View style={styles.section}>
      <Text style={[styles.sectionTitle, { color: textColor }]}>更多服务</Text>
      <View style={[styles.menuCard, { backgroundColor: surfaceColor }]}>
        {menuItems.map((item, index) => (
          <View key={item.id}>
            <TouchableOpacity style={styles.menuItem} onPress={item.onPress}>
              <View style={[styles.menuIcon, { backgroundColor: `${item.iconColor}15` }]}>
                <FontAwesome6 name={item.icon as any} size={18} color={item.iconColor} />
              </View>
              <Text style={[styles.menuTitle, { color: textColor }]}>{item.title}</Text>
              {item.badge && (
                <View style={styles.menuBadge}>
                  <Text style={styles.menuBadgeText}>{item.badge}</Text>
                </View>
              )}
              <FontAwesome6 name="chevron-right" size={16} color={mutedColor} />
            </TouchableOpacity>
            {index < menuItems.length - 1 && (
              <View style={[styles.settingDivider, { backgroundColor: isDark ? '#3D3028' : '#F0E6DC' }]} />
            )}
          </View>
        ))}
      </View>
    </View>
  );

  const renderLogout = () => (
    <View style={styles.section}>
      <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
        <Text style={styles.logoutText}>退出登录</Text>
      </TouchableOpacity>
    </View>
  );

  const renderVersion = () => (
    <View style={styles.versionContainer}>
      <Text style={[styles.versionText, { color: mutedColor }]}>
        时光叙忆 v1.0.0
      </Text>
      <Text style={[styles.copyrightText, { color: mutedColor }]}>
        {(new Date()).getFullYear()} 智慧养老平台
      </Text>
    </View>
  );

  return (
    <Screen>
      <View style={[styles.container, { backgroundColor }]}>
        {renderHeader()}
        <ScrollView
          style={styles.content}
          contentContainerStyle={styles.contentContainer}
          showsVerticalScrollIndicator={false}
        >
          {renderUserCard()}
          {renderSettings()}
          {renderMenu()}
          {renderLogout()}
          {renderVersion()}
        </ScrollView>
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
  content: {
    flex: 1,
  },
  contentContainer: {
    paddingHorizontal: 20,
    paddingBottom: 120,
  },
  userCard: {
    borderRadius: 20,
    marginBottom: 24,
    overflow: 'hidden',
    shadowColor: '#3D2914',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 12,
    elevation: 5,
  },
  userGradient: {
    padding: 20,
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  userAvatar: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: 'rgba(255,255,255,0.3)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  userDetails: {
    flex: 1,
  },
  userName: {
    fontSize: 24,
    fontWeight: '800',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  userMeta: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.85)',
    marginBottom: 10,
  },
  userTags: {
    flexDirection: 'row',
  },
  userTag: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.25)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
    marginRight: 10,
  },
  userTagText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '500',
    marginLeft: 5,
  },
  editButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 14,
  },
  settingsCard: {
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#3D2914',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 16,
  },
  settingIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  settingInfo: {
    flex: 1,
  },
  settingTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 2,
  },
  settingSubtitle: {
    fontSize: 13,
  },
  settingDivider: {
    height: 1,
    marginLeft: 70,
  },
  menuCard: {
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#3D2914',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 16,
  },
  menuIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  menuTitle: {
    flex: 1,
    fontSize: 16,
    fontWeight: '600',
  },
  menuBadge: {
    backgroundColor: '#E74C3C',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 10,
    marginRight: 10,
  },
  menuBadgeText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
  logoutButton: {
    backgroundColor: '#F5EDE6',
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: 'center',
  },
  logoutText: {
    color: '#E74C3C',
    fontSize: 17,
    fontWeight: '600',
  },
  versionContainer: {
    alignItems: 'center',
    paddingVertical: 30,
  },
  versionText: {
    fontSize: 14,
    marginBottom: 6,
  },
  copyrightText: {
    fontSize: 12,
  },
});
