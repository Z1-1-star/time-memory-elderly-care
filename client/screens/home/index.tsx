import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  StyleSheet,
  Dimensions,
} from 'react-native';
import { useSafeRouter } from '@/hooks/useSafeRouter';
import { Screen } from '@/components/Screen';
import { FontAwesome6 } from '@expo/vector-icons';
import { useColorScheme } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const CARD_WIDTH = (SCREEN_WIDTH - 60) / 2;

interface QuickAction {
  id: string;
  title: string;
  icon: string;
  color: string;
  bgColor: string;
  route: string;
}

interface FeatureCard {
  id: string;
  title: string;
  subtitle: string;
  icon: string;
  color: string;
  gradient: readonly [string, string, ...string[]];
  route: string;
}

export default function HomeScreen() {
  const router = useSafeRouter();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  const [greeting, setGreeting] = useState(getGreeting());

  function getGreeting() {
    const hour = new Date().getHours();
    if (hour < 6) return '夜深了';
    if (hour < 9) return '早上好';
    if (hour < 12) return '上午好';
    if (hour < 14) return '中午好';
    if (hour < 18) return '下午好';
    if (hour < 22) return '晚上好';
    return '夜深了';
  }

  const quickActions: QuickAction[] = [
    { id: '1', title: '紧急求助', icon: 'sos', color: '#E74C3C', bgColor: 'rgba(231,76,60,0.12)', route: '/emergency' },
    { id: '2', title: 'AI聊天', icon: 'comments', color: '#E07B39', bgColor: 'rgba(224,123,57,0.12)', route: '/ai-companion' },
    { id: '3', title: '用药提醒', icon: 'pills', color: '#4ECDC4', bgColor: 'rgba(78,205,196,0.12)', route: '/health' },
    { id: '4', title: '记录回忆', icon: 'book', color: '#9B59B6', bgColor: 'rgba(155,89,182,0.12)', route: '/memory' },
  ];

  const features: FeatureCard[] = [
    {
      id: '1',
      title: 'AI情感陪伴',
      subtitle: '方言对话 · 长期记忆',
      icon: 'robot',
      color: '#E07B39',
      gradient: ['#E07B39', '#F39C12'],
      route: '/ai-companion',
    },
    {
      id: '2',
      title: '时光叙忆',
      subtitle: '口述回忆录 · 家族传承',
      icon: 'book-open',
      color: '#9B59B6',
      gradient: ['#9B59B6', '#8E44AD'],
      route: '/memory',
    },
    {
      id: '3',
      title: '健康守护',
      subtitle: '无感监测 · 异常预警',
      icon: 'heart-pulse',
      color: '#4ECDC4',
      gradient: ['#4ECDC4', '#26A69A'],
      route: '/health',
    },
    {
      id: '4',
      title: '代际互动',
      subtitle: '家庭周报 · 时光胶囊',
      icon: 'users',
      color: '#3498DB',
      gradient: ['#3498DB', '#2980B9'],
      route: '/family',
    },
  ];

  const handleQuickAction = (route: string) => {
    router.push(route);
  };

  const backgroundColor = isDark ? '#1A1412' : '#FFF9F5';
  const surfaceColor = isDark ? '#2D2420' : '#FFFFFF';
  const textColor = isDark ? '#FFF9F5' : '#3D2914';
  const mutedColor = isDark ? '#A89080' : '#8B7355';

  return (
    <Screen>
      <ScrollView
        style={[styles.container, { backgroundColor }]}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* 顶部欢迎区 */}
        <View style={styles.headerSection}>
          <View style={styles.headerContent}>
            <View>
              <Text style={[styles.greeting, { color: mutedColor }]}>{greeting}，张爷爷</Text>
              <Text style={[styles.date, { color: mutedColor }]}>
                {new Date().toLocaleDateString('zh-CN', { month: 'long', day: 'numeric', weekday: 'long' })}
              </Text>
            </View>
            <TouchableOpacity
              style={[styles.avatarContainer, { backgroundColor: '#E07B39' }]}
              onPress={() => router.push('/profile')}
            >
              <FontAwesome6 name="user" size={24} color="#FFFFFF" />
            </TouchableOpacity>
          </View>
        </View>

        {/* 紧急求助入口 */}
        <TouchableOpacity
          style={styles.emergencyButton}
          onPress={() => router.push('/emergency')}
          activeOpacity={0.8}
        >
          <LinearGradient
            colors={['#E74C3C', '#C0392B']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.emergencyGradient}
          >
            <View style={styles.emergencyContent}>
              <FontAwesome6 name="phone-volume" size={28} color="#FFFFFF" />
              <View style={styles.emergencyTextContainer}>
                <Text style={styles.emergencyTitle}>一键紧急求助</Text>
                <Text style={styles.emergencySubtitle}>长按3秒快速呼叫家人</Text>
              </View>
              <FontAwesome6 name="chevron-right" size={20} color="rgba(255,255,255,0.7)" />
            </View>
          </LinearGradient>
        </TouchableOpacity>

        {/* 快捷功能入口 */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: textColor }]}>快捷服务</Text>
          <View style={styles.quickActionsGrid}>
            {quickActions.map((action) => (
              <TouchableOpacity
                key={action.id}
                style={[styles.quickActionCard, { backgroundColor: surfaceColor }]}
                onPress={() => handleQuickAction(action.route)}
                activeOpacity={0.7}
              >
                <View style={[styles.quickActionIcon, { backgroundColor: action.bgColor }]}>
                  <FontAwesome6 name={action.icon as any} size={22} color={action.color} />
                </View>
                <Text style={[styles.quickActionTitle, { color: textColor }]}>{action.title}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* 核心功能模块 */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: textColor }]}>核心服务</Text>
          <View style={styles.featuresContainer}>
            {features.map((feature) => (
              <TouchableOpacity
                key={feature.id}
                style={[styles.featureCard, { backgroundColor: surfaceColor }]}
                onPress={() => handleQuickAction(feature.route)}
                activeOpacity={0.7}
              >
                <LinearGradient
                  colors={feature.gradient}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.featureIconBg}
                >
                  <FontAwesome6 name={feature.icon as any} size={24} color="#FFFFFF" />
                </LinearGradient>
                <Text style={[styles.featureTitle, { color: textColor }]}>{feature.title}</Text>
                <Text style={[styles.featureSubtitle, { color: mutedColor }]}>{feature.subtitle}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* 今日问候卡片 */}
        <View style={styles.section}>
          <TouchableOpacity
            style={[styles.dailyCard, { backgroundColor: surfaceColor }]}
            activeOpacity={0.8}
          >
            <LinearGradient
              colors={['#FFE4C4', '#FFDAB9']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.dailyGradient}
            >
              <View style={styles.dailyContent}>
                <View style={styles.dailyLeft}>
                  <View style={styles.dailyEmoji}>
              <FontAwesome6 name="sun" size={32} color="#F39C12" />
            </View>
                </View>
                <View style={styles.dailyRight}>
                  <Text style={[styles.dailyTitle, { color: '#8B4513' }]}>今日暖心提示</Text>
                  <Text style={[styles.dailyText, { color: '#A0522D' }]}>
                    天气晴朗，适合出门散步。记得按时服药，保重身体！
                  </Text>
                </View>
              </View>
            </LinearGradient>
          </TouchableOpacity>
        </View>

        {/* 健康数据预览 */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: textColor }]}>健康数据</Text>
          <View style={styles.healthStatsRow}>
            <View style={[styles.healthStatCard, { backgroundColor: surfaceColor }]}>
              <FontAwesome6 name="shoe-prints" size={20} color="#4ECDC4" />
              <Text style={[styles.healthStatValue, { color: textColor }]}>2,341</Text>
              <Text style={[styles.healthStatLabel, { color: mutedColor }]}>今日步数</Text>
            </View>
            <View style={[styles.healthStatCard, { backgroundColor: surfaceColor }]}>
              <FontAwesome6 name="bed" size={20} color="#9B59B6" />
              <Text style={[styles.healthStatValue, { color: textColor }]}>7.5h</Text>
              <Text style={[styles.healthStatLabel, { color: mutedColor }]}>睡眠时长</Text>
            </View>
            <View style={[styles.healthStatCard, { backgroundColor: surfaceColor }]}>
              <FontAwesome6 name="clock" size={20} color="#E07B39" />
              <Text style={[styles.healthStatValue, { color: textColor }]}>08:00</Text>
              <Text style={[styles.healthStatLabel, { color: mutedColor }]}>起床时间</Text>
            </View>
          </View>
        </View>

        {/* 底部安全区域 */}
        <View style={{ height: 100 }} />
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  contentContainer: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 120,
  },
  headerSection: {
    marginBottom: 20,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  greeting: {
    fontSize: 16,
    fontWeight: '400',
  },
  date: {
    fontSize: 14,
    marginTop: 4,
  },
  avatarContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emergencyButton: {
    marginBottom: 24,
    borderRadius: 16,
    overflow: 'hidden',
  },
  emergencyGradient: {
    paddingVertical: 16,
    paddingHorizontal: 20,
  },
  emergencyContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  emergencyTextContainer: {
    flex: 1,
    marginLeft: 14,
  },
  emergencyTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  emergencySubtitle: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.85)',
    marginTop: 2,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 16,
  },
  quickActionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  quickActionCard: {
    width: (SCREEN_WIDTH - 60) / 2 - 8,
    paddingVertical: 20,
    paddingHorizontal: 16,
    borderRadius: 16,
    marginBottom: 12,
    alignItems: 'center',
    shadowColor: '#3D2914',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  quickActionIcon: {
    width: 52,
    height: 52,
    borderRadius: 26,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  quickActionTitle: {
    fontSize: 15,
    fontWeight: '600',
  },
  featuresContainer: {
    gap: 12,
  },
  featureCard: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 16,
    borderRadius: 16,
    marginBottom: 12,
    shadowColor: '#3D2914',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  featureIconBg: {
    width: 48,
    height: 48,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  featureTitle: {
    flex: 1,
    fontSize: 17,
    fontWeight: '600',
    marginLeft: 14,
  },
  featureSubtitle: {
    fontSize: 13,
    marginRight: 8,
  },
  dailyCard: {
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#3D2914',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  dailyGradient: {
    padding: 16,
  },
  dailyContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dailyLeft: {
    marginRight: 14,
  },
  dailyEmoji: {
    width: 50,
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
  },
  dailyRight: {
    flex: 1,
  },
  dailyTitle: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 4,
  },
  dailyText: {
    fontSize: 14,
    lineHeight: 20,
  },
  healthStatsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  healthStatCard: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 8,
    borderRadius: 16,
    marginHorizontal: 4,
    shadowColor: '#3D2914',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  healthStatValue: {
    fontSize: 20,
    fontWeight: '700',
    marginTop: 8,
  },
  healthStatLabel: {
    fontSize: 12,
    marginTop: 4,
  },
});
