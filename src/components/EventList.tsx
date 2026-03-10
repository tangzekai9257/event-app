import { useEffect, useState } from "react";
import { List, Card, Image, Typography, Space } from "antd";
import { Link, useNavigate } from "react-router-dom";
import dayjs from "dayjs";
import { getEventList } from "../api/event";
import type { EventItem } from "../types";

const { Title, Text } = Typography;

const EventList = () => {
  const [events, setEvents] = useState<EventItem[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  // 加载事件列表
  useEffect(() => {
    const fetchEvents = async () => {
      setLoading(true);
      const data = await getEventList();
      setEvents(data);
      setLoading(false);
    };
    fetchEvents();
  }, []);

  // 格式化时间
  const formatDate = (date?: string, time?: string) => {
    if (!date) return "未知时间";
    return time
      ? dayjs(`${date} ${time}`).format("YYYY-MM-DD HH:mm")
      : dayjs(date).format("YYYY-MM-DD");
  };

  const handleCardClick = (eventId: string) => {
    navigate(`/event/${eventId}`);
  };
  return (
    <div style={{ padding: "24px" }}>
      <Title level={2}>活动列表</Title>
      <List
        grid={{
          gutter: 16, // 卡片间距
          column: 4, // 大屏默认一行4列
          xs: 1, // 超小屏（手机）一行1列
          sm: 2, // 小屏（平板竖屏）一行2列
          md: 3, // 中屏（平板横屏）一行3列
          lg: 4, // 大屏（电脑）一行4列
          xl: 4, // 超大屏一行4列
          xxl: 4, // 极大屏一行4列
        }}
        dataSource={events}
        loading={loading}
        renderItem={(event) => (
          <List.Item>
            <Card
              onClick={() => handleCardClick(event.id)}
              hoverable
              cover={
                <div style={{ height: "180px", overflow: "hidden" }}>
                  <Image
                    src={
                      event.images?.[0]?.url ||
                      "https://via.placeholder.com/400x200?text=No+Image"
                    }
                    alt={event.name}
                    width="100%"
                    height="100%"
                    style={{ objectFit: "cover" }}
                  />
                </div>
              }
              actions={[
                <Text style={{ fontSize: "12px" }}>
                  {formatDate(
                    event.dates.start.localDate,
                    event.dates.start.localTime,
                  )}
                </Text>,
              ]}
            >
              <Card.Meta
                title={
                  <Link
                    to={`/event/${event.id}`}
                    style={{ color: "#1890ff", fontSize: "14px" }}
                  >
                    {event.name}
                  </Link>
                }
                description={
                  <Space>
                    <Text style={{ fontSize: "12px" }}>
                      地点：{event._embedded?.venues?.[0]?.name || "未知"}
                      {event._embedded?.venues?.[0]?.city?.name
                        ? ` (${event._embedded.venues[0].city.name})`
                        : ""}
                    </Text>
                  </Space>
                }
              />
            </Card>
          </List.Item>
        )}
      />
    </div>
  );
};

export default EventList;
