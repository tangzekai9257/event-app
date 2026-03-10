// 列表项类型
export interface EventItem {
  id: string;
  name: string;
  dates: {
    start: {
      localDate?: string;
      localTime?: string;
    };
  };
  images?: Array<{
    url: string;
    width: number;
    height: number;
  }>;
  url: string;
  _embedded?: {
    venues?: Array<{
      name: string;
      city?: {
        name: string;
      };
    }>;
  };
}

// API 返回数据类型
export interface EventApiResponse {
  _embedded?: {
    events: EventItem[];
  };
  page?: {
    totalElements: number;
    size: number;
    number: number;
  };
}