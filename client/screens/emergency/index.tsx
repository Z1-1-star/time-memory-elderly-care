import React, { useState, useRef, useEffect, useLayoutEffect, useCallback } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Animated,
} from 'react-native';
import { Screen } from '@/components/Screen';
import { FontAwesome6 } from '@expo/vector-icons';
import { useColorScheme } from 'react-native';
import { useSafeRouter } from '@/hooks/useSafeRouter';
import { LinearGradient } from 'expo-linear-gradient';

export default function EmergencyScreen() {
  const router = useSafeRouter();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const [isPressing, setIsPressing] = useState(false);
  const [countdown, setCountdown] = useState(3);
  const [isCalling, setIsCalling] = useState(false);
  const [pulseScale, setPulseScale] = useState(1);
  const [countdownScale, setCountdownScale] = useState(1);

  const backgroundColor = isDark ? '#1A1412' : '#FFF9F5';
  const surfaceColor = isDark ? '#2D2420' : '#FFFFFF';
  const textColor = isDark ? '#FFF9F5' : '#3D2914';
  const mutedColor = isDark ? '#A89080' : '#8B7355';

  const emergencyContacts = [
    { id: '1', name: '儿子 张明', phone: '138****5678', isDefault: true },
    { id: '2', name: '女儿 张华', phone: '139****1234', isDefault: true },
    { id: '3', name: '社区服务中心', phone: '010-****5678', isDefault: false },
  ];

  const triggerEmergencyCall = useCallback(() => {
    setIsCalling(true);
    Alert.alert(
      '紧急求助已启动',
      '正在呼叫紧急联系人...',
      [
        {
          text: '取消呼叫',
          style: 'cancel',
          onPress: () => setIsCalling(false),
        },
      ]
    );
  }, []);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPressing && countdown > 0) {
      interval = setInterval(() => {
        setCountdown((prev) => {
          if (prev <= 1) {
            clearInterval(interval);
            triggerEmergencyCall();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isPressing, countdown, triggerEmergencyCall]);

  useLayoutEffect(() => {
    let pulseInterval: ReturnType<typeof setInterval>;
    let countdownInterval: ReturnType<typeof setInterval>;
    
    if (isPressing) {
      pulseInterval = setInterval(() => {
        setPulseScale(prev => prev === 1 ? 1.15 : 1);
      }, 500);
      countdownInterval = setInterval(() => {
        setCountdownScale(prev => prev === 1 ? 1.2 : 1);
      }, 200);
    }
    
    return () => {
      if (pulseInterval) clearInterval(pulseInterval);
      if (countdownInterval) clearInterval(countdownInterval);
      setPulseScale(1);
      setCountdownScale(1);
      setCountdown(3);
    };
  }, [isPressing]);

  const handlePressIn = () => {
    setIsPressing(true);
  };

  const handlePressOut = () => {
    setIsPressing(false);
  };

  const handleCancel = () => {
    setIsCalling(false);
    setIsPressing(false);
    router.back();
  };

  const makeCall = (phone: string) => {
    Alert.alert('拨打电话', `即将拨打 ${phone}`);
  };

  return (
    <Screen>
      <View style={[styles.container, { backgroundColor }]}>
        {/* 顶部 */}
        <View style={styles.header}>
          <TouchableOpacity onPress={handleCancel} style={styles.closeButton}>
            <FontAwesome6 name="xmark" size={24} color={textColor} />
          </TouchableOpacity>
        </View>

        {/* 主内容 */}
        <View style={styles.content}>
          {!isCalling ? (
            <>
              <Text style={[styles.title, { color: textColor }]}>紧急求助</Text>
              <Text style={[styles.subtitle, { color: mutedColor }]}>
                长按按钮3秒自动呼叫
              </Text>

              {/* SOS按钮 */}
              <View style={styles.sosContainer}>
                <View
                  style={[
                    styles.sosPulse,
                    { transform: [{ scale: pulseScale }] },
                  ]}
                >
                  <TouchableOpacity
                    style={styles.sosButton}
                    onPressIn={handlePressIn}
                    onPressOut={handlePressOut}
                    delayLongPress={100}
                  >
                    <LinearGradient
                      colors={isPressing ? ['#C0392B', '#922B21'] : ['#E74C3C', '#C0392B']}
                      start={{ x: 0, y: 0 }}
                      end={{ x: 1, y: 1 }}
                      style={styles.sosGradient}
                    >
                      <FontAwesome6 name="phone-volume" size={48} color="#FFFFFF" />
                      {isPressing && (
                        <Text
                          style={[
                            styles.countdown,
                            { transform: [{ scale: countdownScale }] },
                          ]}
                        >
                          {countdown}
                        </Text>
                      )}
                    </LinearGradient>
                  </TouchableOpacity>
                </View>
                <Text style={[styles.hint, { color: mutedColor }]}>
                  {isPressing ? '请保持按住...' : '按住这里'}
                </Text>
              </View>

              {/* 紧急联系人 */}
              <View style={styles.contactsSection}>
                <Text style={[styles.sectionTitle, { color: textColor }]}>
                  紧急联系人
                </Text>
                {emergencyContacts.map((contact) => (
                  <TouchableOpacity
                    key={contact.id}
                    style={[styles.contactCard, { backgroundColor: surfaceColor }]}
                    onPress={() => makeCall(contact.phone)}
                  >
                    <View style={styles.contactInfo}>
                      <View
                        style={[
                          styles.contactAvatar,
                          { backgroundColor: contact.isDefault ? '#E07B39' : '#4ECDC4' },
                        ]}
                      >
                        <FontAwesome6 name="user" size={20} color="#FFFFFF" />
                      </View>
                      <View>
                        <Text style={[styles.contactName, { color: textColor }]}>
                          {contact.name}
                        </Text>
                        <Text style={[styles.contactPhone, { color: mutedColor }]}>
                          {contact.phone}
                        </Text>
                      </View>
                    </View>
                    <View style={[styles.callButton, { backgroundColor: 'rgba(46,204,113,0.12)' }]}>
                      <FontAwesome6 name="phone" size={18} color="#2ECC71" />
                    </View>
                  </TouchableOpacity>
                ))}
              </View>
            </>
          ) : (
            <>
              {/* 呼叫中状态 */}
              <View style={styles.callingContent}>
                <View style={[styles.callingAvatar, { backgroundColor: '#E74C3C' }]}>
                  <FontAwesome6 name="phone-volume" size={48} color="#FFFFFF" />
                </View>
                <Text style={[styles.callingTitle, { color: textColor }]}>
                  正在呼叫...
                </Text>
                <Text style={[styles.callingSubtitle, { color: mutedColor }]}>
                  请保持冷静，救援即将到来
                </Text>
              </View>

              <TouchableOpacity
                style={[styles.cancelCallButton, { backgroundColor: surfaceColor }]}
                onPress={handleCancel}
              >
                <FontAwesome6 name="phone-slash" size={24} color="#E74C3C" />
                <Text style={[styles.cancelCallText, { color: '#E74C3C' }]}>
                  取消呼叫
                </Text>
              </TouchableOpacity>
            </>
          )}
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
    justifyContent: 'flex-end',
    paddingTop: 50,
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  closeButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(0,0,0,0.05)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    flex: 1,
    paddingHorizontal: 30,
    alignItems: 'center',
  },
  title: {
    fontSize: 32,
    fontWeight: '800',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    marginBottom: 40,
  },
  sosContainer: {
    alignItems: 'center',
    marginBottom: 50,
  },
  sosPulse: {
    marginBottom: 20,
  },
  sosButton: {
    borderRadius: 75,
    overflow: 'hidden',
    shadowColor: '#E74C3C',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 20,
    elevation: 10,
  },
  sosGradient: {
    width: 150,
    height: 150,
    borderRadius: 75,
    justifyContent: 'center',
    alignItems: 'center',
  },
  countdown: {
    fontSize: 48,
    fontWeight: '900',
    color: '#FFFFFF',
    marginTop: 10,
  },
  hint: {
    fontSize: 16,
    marginTop: 15,
  },
  contactsSection: {
    width: '100%',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 16,
  },
  contactCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    borderRadius: 16,
    marginBottom: 12,
    shadowColor: '#3D2914',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  contactInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  contactAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  contactName: {
    fontSize: 17,
    fontWeight: '700',
    marginBottom: 4,
  },
  contactPhone: {
    fontSize: 14,
  },
  callButton: {
    width: 46,
    height: 46,
    borderRadius: 23,
    justifyContent: 'center',
    alignItems: 'center',
  },
  callingContent: {
    alignItems: 'center',
    marginTop: 60,
    marginBottom: 60,
  },
  callingAvatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 30,
  },
  callingTitle: {
    fontSize: 28,
    fontWeight: '800',
    marginBottom: 10,
  },
  callingSubtitle: {
    fontSize: 16,
    textAlign: 'center',
  },
  cancelCallButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 18,
    paddingHorizontal: 40,
    borderRadius: 30,
    marginTop: 30,
  },
  cancelCallText: {
    fontSize: 18,
    fontWeight: '700',
    marginLeft: 12,
  },
});
