import React, {useEffect, useState} from 'react';
import { Layout, Row, Col, Card, Avatar, Typography, Input, Modal, Form, Button, Spin } from 'antd';
const { Title, Text } = Typography;

export default function App(){
  const [users,setUsers]=useState([]);
  const [loading,setLoading]=useState(true);
  const [search,setSearch]=useState('');
  const [selected, setSelected]=useState(null);
  const [isModalOpen,setIsModalOpen]=useState(false);

  useEffect(()=>{
    async function fetchUsers(){
      try{
        const res = await fetch('https://jsonplaceholder.typicode.com/users');
        const data = await res.json();
        setUsers(data);
      } catch(e){
        console.error(e);
      } finally{
        setLoading(false);
      }
    }
    fetchUsers();
  },[]);

  const filtered = users.filter(u => 
    u.name.toLowerCase().includes(search.toLowerCase()) || u.username.toLowerCase().includes(search.toLowerCase())
  );

  const onCardClick = (user) => {
    setSelected(user);
    setIsModalOpen(true);
  };

  const handleCancel = () => {
    setIsModalOpen(false);
  };

  const onFinish = (values) => {
    setUsers(prev => prev.map(u => u.id === selected.id ? {...u, ...values} : u));
    setSelected({...selected, ...values});
    setIsModalOpen(false);
  };

  return (
    <Layout style={{ padding: 24, minHeight: '100vh' }}>
      <Title level={2}>React Assignment 2 - Advanced</Title>
      <Input.Search 
        placeholder="Search by name or username" 
        onChange={(e)=>setSearch(e.target.value)} 
        allowClear
        style={{ maxWidth: 420, marginBottom: 16 }}
      />
      {loading ? (
        <div style={{textAlign:'center', padding:50}}><Spin size="large" /></div>
      ) : (
        <Row gutter={[16,16]}>
          {filtered.map(user => (
            <Col xs={24} sm={12} md={8} lg={6} key={user.id}>
              <Card hoverable onClick={()=>onCardClick(user)}>
                <Card.Meta 
                  avatar={<Avatar size={48} src={`https://avatars.dicebear.com/v2/avataaars/${encodeURIComponent(user.username)}.svg?options[mood][]=happy`} />} 
                  title={user.name} 
                  description={<div><Text>{user.company.name}</Text><br/><Text type="secondary">{user.website}</Text></div>} 
                />
              </Card>
            </Col>
          ))}
        </Row>
      )}

      <Modal title="Edit User" open={isModalOpen} onCancel={handleCancel} footer={null}>
        {selected && (
          <Form layout="vertical" initialValues={{name:selected.name, email:selected.email, phone:selected.phone, website:selected.website}} onFinish={onFinish}>
            <Form.Item name="name" label="Name" rules={[{required:true}]}>
              <Input />
            </Form.Item>
            <Form.Item name="email" label="Email" rules={[{required:true, type:'email'}]}>
              <Input />
            </Form.Item>
            <Form.Item name="phone" label="Phone">
              <Input />
            </Form.Item>
            <Form.Item name="website" label="Website">
              <Input />
            </Form.Item>
            <Form.Item>
              <Button type="primary" htmlType="submit">Save</Button>
              <Button style={{marginLeft:8}} onClick={handleCancel}>Cancel</Button>
            </Form.Item>
          </Form>
        )}
      </Modal>
    </Layout>
  );
}
