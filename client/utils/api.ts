// API 服务配置
const API_BASE_URL = process.env.EXPO_PUBLIC_BACKEND_BASE_URL || 'http://localhost:9091';

export const API_ENDPOINTS = {
  // 用户相关
  GET_USER: (id: string) => `${API_BASE_URL}/api/v1/users/${id}`,
  UPDATE_USER_SETTINGS: (id: string) => `${API_BASE_URL}/api/v1/users/${id}/settings`,
  GET_FAMILY_MEMBERS: (userId: string) => `${API_BASE_URL}/api/v1/users/${userId}/family`,
  
  // AI对话
  AI_CHAT: `${API_BASE_URL}/api/v1/ai/chat`,
  AI_HISTORY: (userId: string) => `${API_BASE_URL}/api/v1/ai/history/${userId}`,
  
  // 健康数据
  GET_HEALTH_RECORDS: (userId: string) => `${API_BASE_URL}/api/v1/health/${userId}/records`,
  ADD_HEALTH_RECORD: (userId: string) => `${API_BASE_URL}/api/v1/health/${userId}/records`,
  GET_MEDICATIONS: (userId: string) => `${API_BASE_URL}/api/v1/health/${userId}/medications`,
  ADD_MEDICATION: (userId: string) => `${API_BASE_URL}/api/v1/health/${userId}/medications`,
  UPDATE_MEDICATION: (userId: string, medId: string) => 
    `${API_BASE_URL}/api/v1/health/${userId}/medications/${medId}`,
  
  // 回忆录
  GET_MEMORIES: (userId: string) => `${API_BASE_URL}/api/v1/memories/${userId}`,
  GET_MEMORY: (userId: string, memoryId: string) => 
    `${API_BASE_URL}/api/v1/memories/${userId}/${memoryId}`,
  CREATE_MEMORY: (userId: string) => `${API_BASE_URL}/api/v1/memories/${userId}`,
  
  // 时光胶囊
  GET_CAPSULES: (userId: string) => `${API_BASE_URL}/api/v1/capsules/${userId}`,
  CREATE_CAPSULE: (userId: string) => `${API_BASE_URL}/api/v1/capsules/${userId}`,
  
  // 家庭周报
  GET_WEEKLY_REPORT: (userId: string) => `${API_BASE_URL}/api/v1/family/${userId}/weekly-report`,
  
  // 消息
  GET_MESSAGES: (userId: string) => `${API_BASE_URL}/api/v1/messages/${userId}`,
  SEND_MESSAGE: (userId: string) => `${API_BASE_URL}/api/v1/messages/${userId}`,
};

export default API_ENDPOINTS;
