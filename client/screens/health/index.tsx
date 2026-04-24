import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  Modal,
  TextInput,
} from 'react-native';
import { Screen } from '@/components/Screen';
import { FontAwesome6 } from '@expo/vector-icons';
import { useColorScheme } from 'react-native';
import { useSafeRouter } from '@/hooks/useSafeRouter';
import { LinearGradient } from 'expo-linear-gradient';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

interface HealthRecord {
  id: string;
  type: 'blood_pressure' | 'blood_sugar' | 'heart_rate';
  value: string;
  time: string;
  status: 'normal' | 'warning' | 'alert';
}

interface Medication {
  id: string;
  name: string;
  dosage: string;
  time: string;
  hasTaken: boolean;
}

interface Alert {
  id: string;
  type: 'warning' | 'info' | 'success';
  title: string;
  content: string;
  time: string;
}

export default function HealthScreen() {
  const router = useSafeRouter();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const [medicationModalVisible, setMedicationModalVisible] = useState(false);

  const backgroundColor = isDark ? '#1A1412' : '#FFF9F5';
  const surfaceColor = isDark ? '#2D2420' : '#FFFFFF';
  const textColor = isDark ? '#FFF9F5' : '#3D2914';
  const mutedColor = isDark ? '#A89080' : '#8B7355';

  const healthRecords: HealthRecord[] = [
    { id: '1', type: 'blood_pressure', value: '128/82', time: '08:30', status: 'normal' },
    { id: '2', type: 'blood_sugar', value: '6.2', time: '07:45', status: 'normal' },
    { id: '3', type: 'heart_rate', value: '72', time: '09:00', status: 'normal' },
  ];

  const medications: Medication[] = [
    { id: '1', name: '降压药', dosage: '1片', time: '08:00', hasTaken: true },
    { id: '2', name: '阿司匹林', dosage: '1片', time: '20:00', hasTaken: false },
    { id: '3', name: '钙片', dosage: '2片', time: '08:00', hasTaken: true },
  ];

  const alerts: Alert[] = [
    {
      id: '1',
      type: 'info',
      title: '用药提醒',
      content: '今晚8点请服用阿司匹林1片',
      time: '15:30',
    },
    {
      id: '2',
      type: 'success',
      title: '健康周报',
      content: '本周健康状况良好，保持良好作息',
      time: '昨天',
    },
    {
      id: '3',
      type: 'warning',
      title: '活动提醒',
      content: '您已连续3小时未活动，建议起身走动',
      time: '10:30',
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'normal':
        return '#2ECC71';
      case 'warning':
        return '#F39C12';
      case 'alert':
        return '#E74C3C';
      default:
        return '#2ECC71';
    }
  };

  const getHealthIcon = (type: string) => {
    switch (type) {
      case 'blood_pressure':
        return 'heart-pulse';
      case 'blood_sugar':
        return 'droplet';
      case 'heart_rate':
        return 'wave-pulse';
      default:
        return 'heart';
    }
  };

  const getHealthLabel = (type: string) => {
    switch (type) {
      case 'blood_pressure':
        return '血压';
      case 'blood_sugar':
        return '血糖';
      case 'heart_rate':
        return '心率';
      default:
        return '';
    }
  };

  const getHealthUnit = (type: string) => {
    switch (type) {
      case 'blood_pressure':
        return 'mmHg';
      case 'blood_sugar':
        return 'mmol/L';
      case 'heart_rate':
        return '次/分';
      default:
        return '';
    }
  };

  const renderHeader = () => (
    <View style={[styles.header, { backgroundColor: surfaceColor }]}>
      <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
        <FontAwesome6 name="chevron-left" size={22} color={textColor} />
      </TouchableOpacity>
      <Text style={[styles.headerTitle, { color: textColor }]}>健康守护</Text>
      <TouchableOpacity style={styles.headerRight}>
        <FontAwesome6 name="bell" size={20} color={textColor} />
        <View style={styles.badge}>
          <Text style={styles.badgeText}>3</Text>
        </View>
      </TouchableOpacity>
    </View>
  );

  const renderAlertSection = () => (
    <View style={styles.section}>
      <Text style={[styles.sectionTitle, { color: textColor }]}>今日提醒</Text>
      <View style={styles.alertCards}>
        {alerts.map((alert) => (
          <TouchableOpacity
            key={alert.id}
            style={[styles.alertCard, { backgroundColor: surfaceColor }]}
          >
            <View
              style={[
                styles.alertIcon,
                {
                  backgroundColor:
                    alert.type === 'warning'
                      ? 'rgba(243,156,18,0.12)'
                      : alert.type === 'success'
                      ? 'rgba(46,204,113,0.12)'
                      : 'rgba(78,205,196,0.12)',
                },
              ]}
            >
              <FontAwesome6
                name={alert.type === 'warning' ? 'exclamation-circle' : alert.type === 'success' ? 'check-circle' : 'info-circle'}
                size={18}
                color={
                  alert.type === 'warning'
                    ? '#F39C12'
                    : alert.type === 'success'
                    ? '#2ECC71'
                    : '#4ECDC4'
                }
              />
            </View>
            <View style={styles.alertContent}>
              <Text style={[styles.alertTitle, { color: textColor }]}>{alert.title}</Text>
              <Text style={[styles.alertText, { color: mutedColor }]} numberOfLines={1}>
                {alert.content}
              </Text>
            </View>
            <Text style={[styles.alertTime, { color: mutedColor }]}>{alert.time}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );

  const renderHealthStats = () => (
    <View style={styles.section}>
      <View style={styles.sectionHeader}>
        <Text style={[styles.sectionTitle, { color: textColor }]}>健康数据</Text>
        <TouchableOpacity>
          <Text style={styles.moreLink}>查看全部</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.healthCards}>
        {healthRecords.map((record) => (
          <TouchableOpacity
            key={record.id}
            style={[styles.healthCard, { backgroundColor: surfaceColor }]}
          >
            <View
              style={[
                styles.healthIconBg,
                { backgroundColor: `${getStatusColor(record.status)}20` },
              ]}
            >
              <FontAwesome6
                name={getHealthIcon(record.type) as any}
                size={20}
                color={getStatusColor(record.status)}
              />
            </View>
            <Text style={[styles.healthLabel, { color: mutedColor }]}>
              {getHealthLabel(record.type)}
            </Text>
            <Text style={[styles.healthValue, { color: textColor }]}>{record.value}</Text>
            <Text style={[styles.healthUnit, { color: mutedColor }]}>
              {getHealthUnit(record.type)}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
      <TouchableOpacity
        style={[styles.addRecordButton, { backgroundColor: surfaceColor }]}
      >
        <View style={[styles.addIcon, { backgroundColor: 'rgba(78,205,196,0.12)' }]}>
          <FontAwesome6 name="plus" size={18} color="#4ECDC4" />
        </View>
        <Text style={[styles.addRecordText, { color: '#4ECDC4' }]}>添加新记录</Text>
      </TouchableOpacity>
    </View>
  );

  const renderMedication = () => (
    <View style={styles.section}>
      <View style={styles.sectionHeader}>
        <Text style={[styles.sectionTitle, { color: textColor }]}>用药提醒</Text>
        <TouchableOpacity onPress={() => setMedicationModalVisible(true)}>
          <Text style={styles.moreLink}>添加用药</Text>
        </TouchableOpacity>
      </View>
      {medications.map((med) => (
        <View key={med.id} style={[styles.medicationCard, { backgroundColor: surfaceColor }]}>
          <View
            style={[
              styles.medIcon,
              {
                backgroundColor: med.hasTaken
                  ? 'rgba(46,204,113,0.12)'
                  : 'rgba(224,123,57,0.12)',
              },
            ]}
          >
            <FontAwesome6
              name="pills"
              size={22}
              color={med.hasTaken ? '#2ECC71' : '#E07B39'}
            />
          </View>
          <View style={styles.medInfo}>
            <Text style={[styles.medName, { color: textColor }]}>{med.name}</Text>
            <Text style={[styles.medDosage, { color: mutedColor }]}>
              {med.dosage} · {med.time}
            </Text>
          </View>
          <TouchableOpacity
            style={[
              styles.medCheck,
              {
                backgroundColor: med.hasTaken
                  ? '#2ECC71'
                  : 'rgba(224,123,57,0.12)',
              },
            ]}
          >
            {med.hasTaken ? (
              <FontAwesome6 name="check" size={16} color="#FFFFFF" />
            ) : (
              <FontAwesome6 name="minus" size={16} color="#E07B39" />
            )}
          </TouchableOpacity>
        </View>
      ))}
    </View>
  );

  const renderActivityMonitor = () => (
    <View style={styles.section}>
      <Text style={[styles.sectionTitle, { color: textColor }]}>行为监测</Text>
      <View style={[styles.activityCard, { backgroundColor: surfaceColor }]}>
        <View style={styles.activityHeader}>
          <View>
            <Text style={[styles.activityTitle, { color: textColor }]}>今日活动概览</Text>
            <Text style={[styles.activitySubtitle, { color: mutedColor }]}>
              智能学习您的作息规律
            </Text>
          </View>
          <View style={[styles.activityBadge, { backgroundColor: 'rgba(46,204,113,0.12)' }]}>
            <Text style={[styles.activityBadgeText, { color: '#2ECC71' }]}>状态良好</Text>
          </View>
        </View>
        <View style={styles.activityStats}>
          <View style={styles.activityStat}>
            <Text style={[styles.activityStatValue, { color: textColor }]}>2,341</Text>
            <Text style={[styles.activityStatLabel, { color: mutedColor }]}>步数</Text>
          </View>
          <View style={styles.activityDivider} />
          <View style={styles.activityStat}>
            <Text style={[styles.activityStatValue, { color: textColor }]}>7.5h</Text>
            <Text style={[styles.activityStatLabel, { color: mutedColor }]}>活动时长</Text>
          </View>
          <View style={styles.activityDivider} />
          <View style={styles.activityStat}>
            <Text style={[styles.activityStatValue, { color: textColor }]}>22:30</Text>
            <Text style={[styles.activityStatLabel, { color: mutedColor }]}>入睡时间</Text>
          </View>
        </View>
        <View style={styles.activityTimeline}>
          <View style={styles.timelineHeader}>
            <Text style={[styles.timelineTitle, { color: textColor }]}>今日活动</Text>
            <Text style={[styles.timelineSubtitle, { color: mutedColor }]}>实时监测</Text>
          </View>
          <View style={styles.timelineItems}>
            <View style={styles.timelineItem}>
              <View style={[styles.timelineDot, { backgroundColor: '#2ECC71' }]} />
              <Text style={[styles.timelineText, { color: mutedColor }]}>06:30 起床</Text>
            </View>
            <View style={styles.timelineItem}>
              <View style={[styles.timelineDot, { backgroundColor: '#4ECDC4' }]} />
              <Text style={[styles.timelineText, { color: mutedColor }]}>07:00 晨练</Text>
            </View>
            <View style={styles.timelineItem}>
              <View style={[styles.timelineDot, { backgroundColor: '#9B59B6' }]} />
              <Text style={[styles.timelineText, { color: mutedColor }]}>08:00 用药</Text>
            </View>
            <View style={styles.timelineItem}>
              <View style={[styles.timelineDot, { backgroundColor: '#E07B39' }]} />
              <Text style={[styles.timelineText, { color: mutedColor }]}>09:00 外出</Text>
            </View>
          </View>
        </View>
      </View>
    </View>
  );

  const renderSOS = () => (
    <View style={styles.section}>
      <TouchableOpacity
        style={styles.sosButton}
        onPress={() => router.push('/emergency')}
      >
        <LinearGradient
          colors={['#E74C3C', '#C0392B']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.sosGradient}
        >
          <FontAwesome6 name="phone-volume" size={26} color="#FFFFFF" />
          <Text style={styles.sosText}>紧急求助</Text>
          <Text style={styles.sosSubtext}>长按3秒拨打</Text>
        </LinearGradient>
      </TouchableOpacity>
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
          {renderAlertSection()}
          {renderHealthStats()}
          {renderMedication()}
          {renderActivityMonitor()}
          {renderSOS()}
        </ScrollView>

        {/* 添加用药弹窗 */}
        <Modal
          visible={medicationModalVisible}
          transparent
          animationType="slide"
          onRequestClose={() => setMedicationModalVisible(false)}
        >
          <View style={styles.modalOverlay}>
            <View style={[styles.modalContent, { backgroundColor: surfaceColor }]}>
              <View style={styles.modalHeader}>
                <Text style={[styles.modalTitle, { color: textColor }]}>添加用药提醒</Text>
                <TouchableOpacity onPress={() => setMedicationModalVisible(false)}>
                  <FontAwesome6 name="xmark" size={20} color={mutedColor} />
                </TouchableOpacity>
              </View>
              <View style={styles.modalForm}>
                <Text style={[styles.formLabel, { color: mutedColor }]}>药品名称</Text>
                <TextInput
                  style={[styles.formInput, { backgroundColor: isDark ? '#1A1412' : '#F5EDE6', color: textColor }]}
                  placeholder="请输入药品名称"
                  placeholderTextColor={mutedColor}
                />
                <Text style={[styles.formLabel, { color: mutedColor }]}>剂量</Text>
                <TextInput
                  style={[styles.formInput, { backgroundColor: isDark ? '#1A1412' : '#F5EDE6', color: textColor }]}
                  placeholder="例如：1片"
                  placeholderTextColor={mutedColor}
                />
                <Text style={[styles.formLabel, { color: mutedColor }]}>服药时间</Text>
                <TextInput
                  style={[styles.formInput, { backgroundColor: isDark ? '#1A1412' : '#F5EDE6', color: textColor }]}
                  placeholder="例如：08:00"
                  placeholderTextColor={mutedColor}
                />
              </View>
              <TouchableOpacity
                style={styles.modalButton}
              >
                <Text style={styles.modalButtonText}>保存</Text>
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
    position: 'relative',
  },
  badge: {
    position: 'absolute',
    top: 4,
    right: 4,
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: '#E74C3C',
    justifyContent: 'center',
    alignItems: 'center',
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '700',
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    paddingHorizontal: 20,
    paddingBottom: 120,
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
  alertCards: {},
  alertCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderRadius: 14,
    marginBottom: 10,
    shadowColor: '#3D2914',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  alertIcon: {
    width: 38,
    height: 38,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  alertContent: {
    flex: 1,
  },
  alertTitle: {
    fontSize: 15,
    fontWeight: '600',
    marginBottom: 2,
  },
  alertText: {
    fontSize: 13,
  },
  alertTime: {
    fontSize: 12,
    marginLeft: 10,
  },
  healthCards: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  healthCard: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 18,
    paddingHorizontal: 10,
    borderRadius: 16,
    marginHorizontal: 4,
    shadowColor: '#3D2914',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  healthIconBg: {
    width: 44,
    height: 44,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  healthLabel: {
    fontSize: 13,
    marginBottom: 4,
  },
  healthValue: {
    fontSize: 20,
    fontWeight: '700',
  },
  healthUnit: {
    fontSize: 11,
    marginTop: 2,
  },
  addRecordButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: 14,
    marginTop: 12,
  },
  addIcon: {
    width: 32,
    height: 32,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  addRecordText: {
    fontSize: 15,
    fontWeight: '600',
  },
  medicationCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderRadius: 14,
    marginBottom: 10,
    shadowColor: '#3D2914',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  medIcon: {
    width: 46,
    height: 46,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  medInfo: {
    flex: 1,
  },
  medName: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  medDosage: {
    fontSize: 14,
  },
  medCheck: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  activityCard: {
    borderRadius: 16,
    padding: 18,
    shadowColor: '#3D2914',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  activityHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 18,
  },
  activityTitle: {
    fontSize: 17,
    fontWeight: '700',
    marginBottom: 4,
  },
  activitySubtitle: {
    fontSize: 13,
  },
  activityBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  activityBadgeText: {
    fontSize: 13,
    fontWeight: '600',
  },
  activityStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 16,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: '#F0E6DC',
    marginBottom: 18,
  },
  activityStat: {
    alignItems: 'center',
  },
  activityStatValue: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 4,
  },
  activityStatLabel: {
    fontSize: 13,
  },
  activityDivider: {
    width: 1,
    height: 30,
    backgroundColor: '#F0E6DC',
  },
  activityTimeline: {},
  timelineHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  timelineTitle: {
    fontSize: 15,
    fontWeight: '600',
  },
  timelineSubtitle: {
    fontSize: 12,
  },
  timelineItems: {},
  timelineItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  timelineDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginRight: 12,
  },
  timelineText: {
    fontSize: 14,
  },
  sosButton: {
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#E74C3C',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 6,
  },
  sosGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 18,
    paddingHorizontal: 24,
  },
  sosText: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '700',
    marginLeft: 14,
  },
  sosSubtext: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 14,
    marginLeft: 12,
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
    marginBottom: 24,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '700',
  },
  modalForm: {
    marginBottom: 24,
  },
  formLabel: {
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 8,
  },
  formInput: {
    fontSize: 16,
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderRadius: 14,
    marginBottom: 16,
  },
  modalButton: {
    backgroundColor: '#E07B39',
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: 'center',
  },
  modalButtonText: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '700',
  },
});
