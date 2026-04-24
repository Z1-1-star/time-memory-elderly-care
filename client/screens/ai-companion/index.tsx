import React, { useState, useRef, useLayoutEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  StyleSheet,
  Dimensions,
  KeyboardAvoidingView,
  Platform,
  Animated,
} from 'react-native';
import { Screen } from '@/components/Screen';
import { FontAwesome6 } from '@expo/vector-icons';
import { useColorScheme } from 'react-native';
import { useSafeRouter } from '@/hooks/useSafeRouter';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

interface Message {
  id: number;
  role: 'user' | 'assistant';
  content: string;
  time: string;
  avatar?: string;
}

interface SuggestedTopic {
  id: string;
  title: string;
  icon: string;
}

export default function AICompanionScreen() {
  const router = useSafeRouter();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const scrollViewRef = useRef<ScrollView>(null);
  const [inputText, setInputText] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [messageIdCounter, setMessageIdCounter] = useState(1);
  const [pulseScale, setPulseScale] = useState(1);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 0,
      role: 'assistant',
      content: '您好，张爷爷！我是您的AI陪伴助手小叙。今天天气真好，您想聊聊什么呢？',
      time: '10:00',
    },
  ]);

  const pulseAnim = useRef(new Animated.Value(1));

  const suggestedTopics: SuggestedTopic[] = [
    { id: '1', title: '天气与出行', icon: 'cloud-sun' },
    { id: '2', title: '健康养生', icon: 'leaf' },
    { id: '3', title: '怀旧故事', icon: 'book' },
    { id: '4', title: '家人话题', icon: 'users' },
    { id: '5', title: '今日新闻', icon: 'newspaper' },
    { id: '6', title: '听首老歌', icon: 'music' },
  ];

  const getCurrentTime = () => {
    const now = new Date();
    return `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
  };

  useLayoutEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (isRecording) {
      interval = setInterval(() => {
        setPulseScale(prev => prev === 1 ? 1.2 : 1);
      }, 600);
    }
    return () => {
      if (interval) clearInterval(interval);
      setPulseScale(1);
    };
  }, [isRecording]);

  const responses = [
    '听起来真有意思！您能跟我多说说吗？',
    '这让我想起了很多美好的事情。您年轻时候一定经历了很多精彩的故事吧！',
    '您说的对，健康是最重要的。我会帮您记住按时服药的。',
    '家人永远是我们最温暖的港湾。您和子女们一定很亲近吧？',
    '太好了！保持好心情对健康很有帮助。我很高兴能陪伴您聊天。',
  ];

  const handleSendMessage = () => {
    if (!inputText.trim()) return;

    const newId = messageIdCounter;
    const newUserMessage: Message = {
      id: newId,
      role: 'user',
      content: inputText,
      time: getCurrentTime(),
    };

    setMessageIdCounter(prev => prev + 1);
    setMessages((prev) => [...prev, newUserMessage]);
    setInputText('');

    setTimeout(() => {
      const responseIndex = inputText.length % responses.length;
      const aiResponse = responses[responseIndex];
      const newAiMessage: Message = {
        id: messageIdCounter + 1,
        role: 'assistant',
        content: aiResponse,
        time: getCurrentTime(),
      };
      setMessageIdCounter(prev => prev + 2);
      setMessages((prev) => [...prev, newAiMessage]);
    }, 1000);

    setTimeout(() => {
      scrollViewRef.current?.scrollToEnd({ animated: true });
    }, 100);
  };

  const handleTopicSelect = (topic: string) => {
    const topicMessages: Record<string, string> = {
      '天气与出行': '今天天气晴朗，最高温度18度，适合出门散步。建议您下午3点左右出去走走，晒晒太阳对身体好。',
      '健康养生': '养生最重要的是保持规律的生活作息。您每天几点起床、几点休息呢？我可以帮您记录。',
      '怀旧故事': '我最喜欢听老故事了。您有什么难忘的回忆想和我分享吗？我会帮您保存这些珍贵的故事。',
      '家人话题': '家人的陪伴是最温暖的。您想和子女们说些什么吗？我可以帮您发送消息给他们。',
      '今日新闻': '今天有一条好消息：社区将举办重阳节活动，邀请老年朋友们参加。您有兴趣吗？',
      '听首老歌': '好的，我来给您播放一首经典老歌。《甜蜜蜜》《月亮代表我的心》《夜来香》，您想听哪一首？',
    };
    const newId = messageIdCounter;
    const newAiMessage: Message = {
      id: newId,
      role: 'assistant',
      content: topicMessages[topic] || '您想聊什么呢？',
      time: getCurrentTime(),
    };
    setMessageIdCounter(prev => prev + 1);
    setMessages((prev) => [...prev, newAiMessage]);
    setTimeout(() => {
      scrollViewRef.current?.scrollToEnd({ animated: true });
    }, 100);
  };

  const handleVoiceRecord = () => {
    setIsRecording(!isRecording);
    if (!isRecording) {
      const currentId = messageIdCounter;
      setTimeout(() => {
        setIsRecording(false);
        const newAiMessage: Message = {
          id: currentId,
          role: 'assistant',
          content: '好的，我听到了。您说想吃红烧肉，对吗？',
          time: getCurrentTime(),
        };
        setMessageIdCounter(currentId + 1);
        setMessages((prev) => [...prev, newAiMessage]);
      }, 3000);
    }
  };

  const backgroundColor = isDark ? '#1A1412' : '#FFF9F5';
  const surfaceColor = isDark ? '#2D2420' : '#FFFFFF';
  const textColor = isDark ? '#FFF9F5' : '#3D2914';
  const mutedColor = isDark ? '#A89080' : '#8B7355';
  const userBubbleColor = isDark ? '#E07B39' : '#E07B39';
  const aiBubbleColor = isDark ? '#3D3028' : '#F5EDE6';

  return (
    <Screen>
      <KeyboardAvoidingView
        style={[styles.container, { backgroundColor }]}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={0}
      >
        {/* 顶部标题栏 */}
        <View style={[styles.header, { backgroundColor: surfaceColor }]}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
            <FontAwesome6 name="chevron-left" size={22} color={textColor} />
          </TouchableOpacity>
          <View style={styles.headerCenter}>
            <View style={[styles.aiAvatar, { backgroundColor: '#E07B39' }]}>
              <FontAwesome6 name="robot" size={20} color="#FFFFFF" />
            </View>
            <View>
              <Text style={[styles.headerTitle, { color: textColor }]}>小叙</Text>
              <Text style={[styles.headerSubtitle, { color: '#2ECC71' }]}>在线</Text>
            </View>
          </View>
          <TouchableOpacity style={styles.menuButton}>
            <FontAwesome6 name="ellipsis-vertical" size={20} color={textColor} />
          </TouchableOpacity>
        </View>

        {/* 消息列表 */}
        <ScrollView
          ref={scrollViewRef}
          style={styles.messageList}
          contentContainerStyle={styles.messageListContent}
          showsVerticalScrollIndicator={false}
        >
          {/* 推荐话题 */}
          <View style={styles.topicsSection}>
            <Text style={[styles.topicsTitle, { color: mutedColor }]}>您想聊些什么？</Text>
            <View style={styles.topicsGrid}>
              {suggestedTopics.map((topic) => (
                <TouchableOpacity
                  key={topic.id}
                  style={[styles.topicChip, { backgroundColor: surfaceColor }]}
                  onPress={() => handleTopicSelect(topic.title)}
                >
                  <FontAwesome6
                    name={topic.icon as any}
                    size={16}
                    color="#E07B39"
                    style={{ marginRight: 6 }}
                  />
                  <Text style={[styles.topicText, { color: textColor }]}>{topic.title}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* 消息 */}
          {messages.map((message) => (
            <View
              key={message.id}
              style={[
                styles.messageRow,
                message.role === 'user' ? styles.userMessageRow : styles.aiMessageRow,
              ]}
            >
              {message.role === 'assistant' && (
                <View style={[styles.aiAvatarSmall, { backgroundColor: '#E07B39' }]}>
                  <FontAwesome6 name="robot" size={14} color="#FFFFFF" />
                </View>
              )}
              <View
                style={[
                  styles.messageBubble,
                  message.role === 'user'
                    ? { backgroundColor: userBubbleColor }
                    : { backgroundColor: aiBubbleColor },
                ]}
              >
                <Text
                  style={[
                    styles.messageText,
                    { color: message.role === 'user' ? '#FFFFFF' : textColor },
                  ]}
                >
                  {message.content}
                </Text>
                <Text
                  style={[
                    styles.messageTime,
                    {
                      color: message.role === 'user' ? 'rgba(255,255,255,0.7)' : mutedColor,
                    },
                  ]}
                >
                  {message.time}
                </Text>
              </View>
              {message.role === 'user' && (
                <View style={[styles.userAvatarSmall, { backgroundColor: '#4ECDC4' }]}>
                  <FontAwesome6 name="user" size={14} color="#FFFFFF" />
                </View>
              )}
            </View>
          ))}
        </ScrollView>

        {/* 输入区域 */}
        <View style={[styles.inputContainer, { backgroundColor: surfaceColor }]}>
          <TouchableOpacity
            style={[styles.voiceButton, isRecording && styles.voiceButtonActive]}
            onPress={handleVoiceRecord}
          >
            <View style={{ transform: [{ scale: pulseScale }] }}>
              <FontAwesome6
                name={isRecording ? 'stop-circle' : 'microphone'}
                size={26}
                color={isRecording ? '#E74C3C' : '#E07B39'}
              />
            </View>
          </TouchableOpacity>

          <View style={[styles.inputWrapper, { backgroundColor: isDark ? '#1A1412' : '#F5EDE6' }]}>
            <TextInput
              style={[styles.textInput, { color: textColor }]}
              placeholder="输入您想说的话..."
              placeholderTextColor={mutedColor}
              value={inputText}
              onChangeText={setInputText}
              multiline
              maxLength={500}
            />
          </View>

          <TouchableOpacity
            style={[styles.sendButton, !inputText.trim() && styles.sendButtonDisabled]}
            onPress={handleSendMessage}
            disabled={!inputText.trim()}
          >
            <FontAwesome6
              name="paper-plane"
              size={20}
              color={inputText.trim() ? '#FFFFFF' : mutedColor}
            />
          </TouchableOpacity>
        </View>

        {/* 录音状态提示 */}
        {isRecording && (
          <View style={styles.recordingIndicator}>
            <View style={styles.recordingDot} />
            <Text style={styles.recordingText}>正在聆听...</Text>
          </View>
        )}
      </KeyboardAvoidingView>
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
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    shadowColor: '#3D2914',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  backButton: {
    padding: 8,
  },
  headerCenter: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  aiAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
  },
  headerSubtitle: {
    fontSize: 12,
    fontWeight: '500',
  },
  menuButton: {
    padding: 8,
  },
  messageList: {
    flex: 1,
  },
  messageListContent: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 20,
  },
  topicsSection: {
    marginBottom: 20,
  },
  topicsTitle: {
    fontSize: 14,
    marginBottom: 12,
  },
  topicsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  topicChip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 20,
    marginRight: 8,
    marginBottom: 8,
  },
  topicText: {
    fontSize: 14,
    fontWeight: '500',
  },
  messageRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    marginBottom: 12,
  },
  userMessageRow: {
    justifyContent: 'flex-end',
  },
  aiMessageRow: {
    justifyContent: 'flex-start',
  },
  aiAvatarSmall: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  userAvatarSmall: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 8,
  },
  messageBubble: {
    maxWidth: SCREEN_WIDTH * 0.7,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 20,
  },
  messageText: {
    fontSize: 16,
    lineHeight: 24,
  },
  messageTime: {
    fontSize: 11,
    marginTop: 4,
    alignSelf: 'flex-end',
  },
  inputContainer: {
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
  voiceButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  voiceButtonActive: {
    backgroundColor: 'rgba(231, 76, 60, 0.1)',
  },
  inputWrapper: {
    flex: 1,
    borderRadius: 24,
    paddingHorizontal: 16,
    paddingVertical: 10,
    maxHeight: 100,
  },
  textInput: {
    fontSize: 16,
    lineHeight: 22,
    maxHeight: 80,
  },
  sendButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#E07B39',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 10,
  },
  sendButtonDisabled: {
    backgroundColor: 'rgba(224, 123, 57, 0.3)',
  },
  recordingIndicator: {
    position: 'absolute',
    bottom: 100,
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(231, 76, 60, 0.9)',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 20,
  },
  recordingDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#FFFFFF',
    marginRight: 8,
  },
  recordingText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
  },
});
