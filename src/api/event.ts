import axios from 'axios';
import type { EventApiResponse, EventItem } from '../types';

// API密钥
const API_KEY = 'AJIubp2Y9E8NY4rBrYmVt2nJqHjghF8S';

// 获取事件列表
export const getEventList = async (): Promise<EventItem[]> => {
  try {
    const res = await axios.get<EventApiResponse>('/ticketmaster-api/discovery/v2/events.json', {
      params: {
        apikey: API_KEY,
        size: 20, // 显示前20条
      },
    });
    return res.data._embedded?.events || [];
  } catch (error) {
    console.error('获取事件列表失败：', error);
    return [];
  }
};

// 根据ID获取事件详情
export const getEventDetail = async (eventId: string): Promise<EventItem | null> => {
  try {
    const res = await axios.get<EventApiResponse>('/ticketmaster-api/discovery/v2/events.json', {
      params: {
        apikey: API_KEY,
        id: eventId, 
        size: 1,
      },
    });
    const event = res.data._embedded?.events?.[0] || null;
    console.log('详情数据：', event);
    return event;
  } catch (error) {
    console.error('获取事件详情失败：', error);
    return null;
  }
};