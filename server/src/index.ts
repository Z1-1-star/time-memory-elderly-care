import express from "express";
import cors from "cors";

const app = express();
const port = process.env.PORT || 9091;

// Middleware
app.use(cors());
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));

// ============================================
// 模拟数据存储
// ============================================

// 用户数据
const users = new Map();
users.set('1', {
  id: '1',
  name: '张爷爷',
  age: 78,
  phone: '138****5678',
  healthLevel: '良好',
  joinDate: '2023-01-15',
  familyMembers: [
    { id: '1', name: '儿子 张明', relationship: '儿子', phone: '138****5678' },
    { id: '2', name: '女儿 张华', relationship: '女儿', phone: '139****1234' },
  ],
  settings: {
    voiceEnabled: true,
    reminderEnabled: true,
    familyNotifyEnabled: true,
    fontSize: 'large',
    speechEnabled: true,
  },
});

// 回忆录数据
const memories = new Map();
memories.set('1', {
  id: '1',
  userId: '1',
  title: '我的知青岁月',
  content: '1968年，我响应号召去了东北农村插队。那里的冬天特别冷，但乡亲们对我们很好...',
  date: '2024-03-15',
  tags: ['知青', '东北', '青春'],
  createdAt: '2024-03-15T10:30:00Z',
});
memories.set('2', {
  id: '2',
  userId: '1',
  title: '与老伴的相识',
  content: '那是在1958年的春天，她穿着一条碎花裙子，站在工厂门口...',
  date: '2024-02-20',
  tags: ['爱情', '相识', '老伴'],
  createdAt: '2024-02-20T14:20:00Z',
});

// 健康记录数据
const healthRecords = new Map();
healthRecords.set('1', {
  id: '1',
  userId: '1',
  type: 'blood_pressure',
  value: '128/82',
  time: '08:30',
  status: 'normal',
  date: new Date().toISOString().split('T')[0],
});

// 用药记录数据
const medications = new Map();
medications.set('1', {
  id: '1',
  userId: '1',
  name: '降压药',
  dosage: '1片',
  time: '08:00',
  hasTaken: true,
  lastTakenAt: '2024-10-15T08:00:00Z',
});
medications.set('2', {
  id: '2',
  userId: '1',
  name: '阿司匹林',
  dosage: '1片',
  time: '20:00',
  hasTaken: false,
  lastTakenAt: null,
});

// AI对话历史
const aiConversations = new Map();

// 时光胶囊数据
const timeCapsules = new Map();
timeCapsules.set('1', {
  id: '1',
  userId: '1',
  title: '给孙子的一封信',
  recipient: '张小明',
  content: '亲爱的小明，当你读到这封信时...',
  openDate: '2030-01-01',
  status: '待开启',
  createdAt: '2024-01-01T00:00:00Z',
});

// ============================================
// 辅助函数
// ============================================

const generateId = () => Math.random().toString(36).substring(2, 15);

// ============================================
// 健康检查
// ============================================
app.get('/api/v1/health', (req, res) => {
  console.log('Health check success');
  res.status(200).json({ status: 'ok', timestamp: new Date().toISOString() });
});

// ============================================
// 用户相关 API
// ============================================

// 获取用户信息
app.get('/api/v1/users/:id', (req, res) => {
  const { id } = req.params;
  const user = users.get(id);
  if (!user) {
    return res.status(404).json({ error: '用户不存在' });
  }
  res.json(user);
});

// 更新用户设置
app.put('/api/v1/users/:id/settings', (req, res) => {
  const { id } = req.params;
  const { settings } = req.body;
  const user = users.get(id);
  if (!user) {
    return res.status(404).json({ error: '用户不存在' });
  }
  user.settings = { ...user.settings, ...settings };
  res.json({ success: true, settings: user.settings });
});

// 获取家庭成员列表
app.get('/api/v1/users/:id/family', (req, res) => {
  const { id } = req.params;
  const user = users.get(id);
  if (!user) {
    return res.status(404).json({ error: '用户不存在' });
  }
  res.json({ familyMembers: user.familyMembers });
});

// ============================================
// AI 对话 API
// ============================================

// 发送消息并获取AI回复
app.post('/api/v1/ai/chat', (req, res) => {
  const { userId, message, context } = req.body;
  
  // 模拟AI回复
  const responses = [
    '听起来真有意思！您能跟我多说说吗？',
    '这让我想起了很多美好的事情。您年轻时候一定经历了很多精彩的故事吧！',
    '您说的对，健康是最重要的。我会帮您记住按时服药的。',
    '家人永远是我们最温暖的港湾。您和子女们一定很亲近吧？',
    '太好了！保持好心情对健康很有帮助。我很高兴能陪伴您聊天。',
    '谢谢您的分享，每一个故事都很珍贵。我会帮您保存这些回忆的。',
    '今天的天气真不错，适合出门走走。您要注意身体，别太累了。',
  ];
  
  const aiResponse = responses[Math.floor(Math.random() * responses.length)];
  
  res.json({
    success: true,
    response: aiResponse,
    timestamp: new Date().toISOString(),
  });
});

// 获取AI对话历史
app.get('/api/v1/ai/history/:userId', (req, res) => {
  const { userId } = req.params;
  const history = aiConversations.get(userId) || [];
  res.json({ history });
});

// ============================================
// 健康数据 API
// ============================================

// 获取健康记录列表
app.get('/api/v1/health/:userId/records', (req, res) => {
  const { userId } = req.params;
  const records = Array.from(healthRecords.values())
    .filter(r => r.userId === userId)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  res.json({ records });
});

// 添加健康记录
app.post('/api/v1/health/:userId/records', (req, res) => {
  const { userId } = req.params;
  const { type, value, time } = req.body;
  
  const id = generateId();
  const record = {
    id,
    userId,
    type,
    value,
    time,
    date: new Date().toISOString().split('T')[0],
    status: 'normal',
  };
  
  healthRecords.set(id, record);
  res.json({ success: true, record });
});

// 获取用药提醒列表
app.get('/api/v1/health/:userId/medications', (req, res) => {
  const { userId } = req.params;
  const meds = Array.from(medications.values())
    .filter(m => m.userId === userId);
  res.json({ medications: meds });
});

// 添加用药提醒
app.post('/api/v1/health/:userId/medications', (req, res) => {
  const { userId } = req.params;
  const { name, dosage, time } = req.body;
  
  const id = generateId();
  const medication = {
    id,
    userId,
    name,
    dosage,
    time,
    hasTaken: false,
    lastTakenAt: null,
  };
  
  medications.set(id, medication);
  res.json({ success: true, medication });
});

// 更新用药状态
app.put('/api/v1/health/:userId/medications/:medId', (req, res) => {
  const { userId, medId } = req.params;
  const { hasTaken } = req.body;
  
  const medication = medications.get(medId);
  if (!medication || medication.userId !== userId) {
    return res.status(404).json({ error: '用药记录不存在' });
  }
  
  medication.hasTaken = hasTaken;
  medication.lastTakenAt = hasTaken ? new Date().toISOString() : null;
  
  res.json({ success: true, medication });
});

// ============================================
// 回忆录 API
// ============================================

// 获取回忆录列表
app.get('/api/v1/memories/:userId', (req, res) => {
  const { userId } = req.params;
  const mems = Array.from(memories.values())
    .filter(m => m.userId === userId)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  res.json({ memories: mems });
});

// 获取单条回忆录
app.get('/api/v1/memories/:userId/:memoryId', (req, res) => {
  const { memoryId } = req.params;
  const memory = memories.get(memoryId);
  if (!memory) {
    return res.status(404).json({ error: '回忆录不存在' });
  }
  res.json(memory);
});

// 创建回忆录
app.post('/api/v1/memories/:userId', (req, res) => {
  const { userId } = req.params;
  const { title, content, tags } = req.body;
  
  const id = generateId();
  const memory = {
    id,
    userId,
    title,
    content,
    tags: tags || [],
    date: new Date().toISOString().split('T')[0],
    createdAt: new Date().toISOString(),
  };
  
  memories.set(id, memory);
  res.json({ success: true, memory });
});

// ============================================
// 时光胶囊 API
// ============================================

// 获取时光胶囊列表
app.get('/api/v1/capsules/:userId', (req, res) => {
  const { userId } = req.params;
  const capsules = Array.from(timeCapsules.values())
    .filter(c => c.userId === userId)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  res.json({ capsules });
});

// 创建时光胶囊
app.post('/api/v1/capsules/:userId', (req, res) => {
  const { userId } = req.params;
  const { title, recipient, content, openDate } = req.body;
  
  const id = generateId();
  const capsule = {
    id,
    userId,
    title,
    recipient,
    content,
    openDate,
    status: '待开启',
    createdAt: new Date().toISOString(),
  };
  
  timeCapsules.set(id, capsule);
  res.json({ success: true, capsule });
});

// ============================================
// 家庭周报 API
// ============================================

// 获取家庭周报
app.get('/api/v1/family/:userId/weekly-report', (req, res) => {
  const { userId } = req.params;
  const report = {
    id: generateId(),
    userId,
    week: '第42周',
    date: '2024-10-14 至 2024-10-20',
    emotionScore: 85,
    activityScore: 78,
    sleepQuality: '良好',
    summary: '本周整体状态良好，情绪稳定，积极参与社区活动。与家人保持密切联系。',
    details: {
      dailyActivities: [
        { date: '周一', activity: '公园散步', duration: 60 },
        { date: '周二', activity: '社区活动', duration: 120 },
        { date: '周三', activity: '居家休息', duration: 0 },
      ],
      healthAlerts: [],
    },
  };
  res.json(report);
});

// ============================================
// 消息 API
// ============================================

// 获取家庭消息列表
app.get('/api/v1/messages/:userId', (req, res) => {
  const { userId } = req.params;
  const messages = [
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
  ];
  res.json({ messages });
});

// 发送消息
app.post('/api/v1/messages/:userId', (req, res) => {
  const { userId } = req.params;
  const { content, type } = req.body;
  
  const message = {
    id: generateId(),
    senderId: 'me',
    senderName: '我',
    content,
    time: new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' }),
    type: type || 'text',
    isFromMe: true,
  };
  
  res.json({ success: true, message });
});

// ============================================
// 启动服务器
// ============================================

app.listen(port, () => {
  console.log(`时光叙忆养老平台 API 服务已启动`);
  console.log(`Server listening at http://localhost:${port}/`);
  console.log(`API 端点前缀: /api/v1`);
});
