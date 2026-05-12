import React, { useState, useEffect } from 'react';
import { Card, Typography, Spin, Alert, Row, Col, Avatar } from 'antd';
import { UserOutlined, CalendarOutlined } from '@ant-design/icons';
import { Link } from 'react-router-dom';
import api from '../services/api';

const { Title, Paragraph, Text } = Typography;

const Home = () => {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchPosts = async () => {
            try {
                const res = await api.get('/posts');
                setPosts(res.data);
                setLoading(false);
            } catch (err) {
                setError('Failed to fetch posts');
                setLoading(false);
            }
        };

        fetchPosts();
    }, []);

    if (loading) return <div style={{ textAlign: 'center', marginTop: '50px' }}><Spin size="large" /></div>;
    if (error) return <Alert message="Error" description={error} type="error" showIcon />;

    return (
        <div className="container" style={{ marginTop: '30px' }}>
            <div style={{ textAlign: 'center', marginBottom: '40px' }}>
                <Title level={1} style={{ marginBottom: '8px' }}>Latest Blog Posts</Title>
                <Text type="secondary" style={{ fontSize: '16px' }}>Discover stories, thinking, and expertise from writers on any topic.</Text>
            </div>

            {posts.length === 0 ? (
                <Alert message="No posts available." type="info" showIcon />
            ) : (
                <Row gutter={[24, 24]}>
                    {posts.map((post) => (
                        <Col xs={24} sm={12} md={8} key={post._id}>
                            <Link to={`/post/${post._id}`}>
                                <Card hoverable style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                                    <Title level={4} style={{ marginBottom: '16px', overflow: 'hidden', textOverflow: 'ellipsis', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical' }}>
                                        {post.title}
                                    </Title>
                                    <Paragraph type="secondary" style={{ flexGrow: 1, overflow: 'hidden', textOverflow: 'ellipsis', display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical' }}>
                                        {post.content}
                                    </Paragraph>
                                    <div style={{ marginTop: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid #f0f0f0', paddingTop: '12px' }}>
                                        <Text type="secondary" style={{ fontSize: '12px' }}>
                                            <Avatar size="small" icon={<UserOutlined />} style={{ marginRight: '8px' }} />
                                            {post.author}
                                        </Text>
                                        <Text type="secondary" style={{ fontSize: '12px' }}>
                                            <CalendarOutlined style={{ marginRight: '4px' }} />
                                            {new Date(post.createdAt).toLocaleDateString()}
                                        </Text>
                                    </div>
                                </Card>
                            </Link>
                        </Col>
                    ))}
                </Row>
            )}
        </div>
    );
};

export default Home;
