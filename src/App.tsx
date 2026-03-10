import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Layout, Typography } from 'antd'; 
import EventList from './components/EventList';
import EventDetail from './components/EventDetail';
import 'antd/dist/reset.css';

const { Header, Content, Footer } = Layout;
const { Title } = Typography;

function App() {
  return (
    <Router>
      <Layout style={{ minHeight: '100vh' }}>
        <Header style={{ background: '#fff', padding: '0 24px' }}>
          <Title level={3} style={{ margin: '16px 0' }}>
            Event App (TANGZEKAI)
          </Title>
        </Header>
        <Content style={{ background: '#f5f5f5' }}>
          <Routes>
            <Route path="/" element={<EventList />} />
            <Route path="/event/:id" element={<EventDetail />} />
          </Routes>
        </Content>
        <Footer style={{ textAlign: 'center' }}>
          Event App - 面试作业 ©{new Date().getFullYear()}
        </Footer>
      </Layout>
    </Router>
  );
}

export default App;