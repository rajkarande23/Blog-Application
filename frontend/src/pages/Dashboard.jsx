import React, { useState, useEffect, useContext } from 'react';
import { Typography, Row, Col, Card, Spin, Alert, Button, Popconfirm, message, Statistic } from 'antd';
import { EditOutlined, DeleteOutlined, FileTextOutlined } from '@ant-design/icons';
import { Link, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { AuthContext } from '../context/AuthContext';

const { Title, Paragraph } = Typography;

const Dashboard = () => {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();

    useEffect(() => {
        fetchMyPosts();
    }, []);

    const fetchMyPosts = async () => {
        try {
            const res = await api.get('/posts');
            // Filter posts to show only the logged-in user's posts
            const myPosts = res.data.filter(post => post.userId === user._id);
            setPosts(myPosts);
            setLoading(false);
        } catch (err) {
            message.error('Failed to fetch your posts');
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        try {
            await api.delete(`/posts/${id}`);
            message.success('Post deleted successfully');
            setPosts(posts.filter(post => post._id !== id));
        } catch (err) {
            message.error('Failed to delete post');
        }
    };

    if (loading) return <div style={{ textAlign: 'center', marginTop: '50px' }}><Spin size="large" /></div>;

    return (
        <div className="container" style={{ marginTop: '30px' }}>
            <Title level={2}>Dashboard</Title>
            
            <Row gutter={16} style={{ marginBottom: '30px' }}>
                <Col span={8}>
                    <Card>
                        <Statistic title="Total Posts" value={posts.length} prefix={<FileTextOutlined />} />
                    </Card>
                </Col>
            </Row>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <Title level={3} style={{ margin: 0 }}>My Posts</Title>
                <Button type="primary" onClick={() => navigate('/create')}>Create New Post</Button>
            </div>

            {posts.length === 0 ? (
                <Alert message="You haven't created any posts yet." type="info" showIcon />
            ) : (
                <Row gutter={[24, 24]}>
                    {posts.map(post => (
                        <Col xs={24} sm={12} md={8} key={post._id}>
                            <Card 
                                hoverable
                                actions={[
                                    <Link to={`/edit/${post._id}`}><EditOutlined key="edit" /></Link>,
                                    <Popconfirm title="Are you sure?" onConfirm={() => handleDelete(post._id)}>
                                        <DeleteOutlined key="delete" style={{ color: 'red' }} />
                                    </Popconfirm>
                                ]}
                                style={{ height: '100%', display: 'flex', flexDirection: 'column' }}
                            >
                                <Link to={`/post/${post._id}`}>
                                    <Card.Meta 
                                        title={post.title} 
                                        description={
                                            <div style={{ overflow: 'hidden', textOverflow: 'ellipsis', display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical' }}>
                                                {post.content}
                                            </div>
                                        } 
                                    />
                                </Link>
                            </Card>
                        </Col>
                    ))}
                </Row>
            )}
        </div>
    );
};

export default Dashboard;
