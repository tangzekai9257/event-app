import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, Image, Typography, Button, Skeleton, Space, Descriptions } from 'antd';
import dayjs from 'dayjs';
import { getEventDetail } from '../api/event';
import type { EventItem } from '../types';

const { Title, Text, Paragraph } = Typography;

const EventDetail = () => {
  const { id } = useParams<{ id: string }>(); // 获取URL中的事件ID
  const navigate = useNavigate();
  const [event, setEvent] = useState<EventItem | null>(null);
  const [loading, setLoading] = useState(true);

  // 加载事件详情
  useEffect(() => {
    if (!id) return;
    const fetchEventDetail = async () => {
      setLoading(true);
      const data = await getEventDetail(id);
      setEvent(data);
      setLoading(false);
    };
    fetchEventDetail();
  }, [id]);

  if (loading) {
    return <Skeleton active style={{ padding: '24px' }} />;
  }

  if (!event) {
    return (
      <div style={{ padding: '24px' }}>
        <Text style={{ color: '#ff4d4f' }}>未找到该活动详情</Text>
        <Button onClick={() => navigate('/')} style={{ marginTop: 16, marginLeft: 16 }}>
          返回列表
        </Button>
      </div>
    );
  }

  return (
    <div style={{ padding: '24px', maxWidth: '1000px', margin: '0 auto' }}>
      <Button onClick={() => navigate('/')} style={{ marginBottom: 16 }}>
        返回活动列表
      </Button>

      <Card>
        <Space direction="vertical" size="large" style={{ width: '100%' }}>
          <Title level={2}>{event.name}</Title>

          <Image
            src={event.images?.[0]?.url || 'https://via.placeholder.com/800x400?text=No+Image'}
            alt={event.name}
            width="100%"
            style={{ maxHeight: '400px', objectFit: 'cover' }}
          />

          <Descriptions bordered column={2}>
            <Descriptions.Item label="活动时间">
              {event.dates.start.localDate
                ? dayjs(event.dates.start.localDate).format('YYYY-MM-DD') +
                  (event.dates.start.localTime ? ` ${event.dates.start.localTime}` : '')
                : '未知时间'}
            </Descriptions.Item>
            <Descriptions.Item label="活动地点">
              {event._embedded?.venues?.[0]?.name || '未知'}
              {event._embedded?.venues?.[0]?.city?.name ? ` (${event._embedded.venues[0].city.name})` : ''}
            </Descriptions.Item>
            <Descriptions.Item label="官方链接" span={2}>
              <a href={event.url} target="_blank" rel="noopener noreferrer">
                查看官方详情
              </a>
            </Descriptions.Item>
          </Descriptions>

          <Paragraph>
            <Text strong>活动简介：</Text>
            <Text>暂无更多详情（API 返回数据限制）</Text>
          </Paragraph>
        </Space>
      </Card>
    </div>
  );
};

export default EventDetail;