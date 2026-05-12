import React, { useState, useEffect, useContext } from 'react';
import { Typography, Spin, Alert, Button, Avatar, Divider, Popconfirm, message } from 'antd';
import { UserOutlined, CalendarOutlined, EditOutlined, DeleteOutlined, ArrowLeftOutlined } from '@ant-design/icons';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { AuthContext } from '../context/AuthContext';

const { Title, Paragraph, Text } = Typography;

const SingleBlog = () => {
    const [post, setPost] = useState(null);
    const [loading, setLoading] = useState(true);
    const { id } = useParams();
    const navigate = useNavigate();
    const { user } = useContext(AuthContext);

    useEffect(() => {
        const fetchPost = async () => {
            try {
                const res = await api.get(`/posts/${id}`);
                setPost(res.data);
                setLoading(false);
            } catch (err) {
                message.error('Failed to load post');
                setLoading(false);
            }
        };
        fetchPost();
    }, [id]);

    const handleDelete = async () => {
        try {
            await api.delete(`/posts/${id}`);
            message.success('Post deleted successfully');
            navigate('/dashboard');
        } catch (err) {
            message.error('Failed to delete post');
        }
    };

    if (loading) return <div style={{ textAlign: 'center', marginTop: '50px' }}><Spin size="large" /></div>;
    if (!post) return <Alert message="Post not found" type="error" />;

    const isOwner = user && user._id === post.userId;

    return (
        <div className="container" style={{ marginTop: '30px', maxWidth: '800px', background: '#fff', padding: '40px', borderRadius: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
            <Button type="link" icon={<ArrowLeftOutlined />} onClick={() => navigate(-1)} style={{ padding: 0, marginBottom: '20px' }}>
                Back
            </Button>
            
            <Title level={1}>{post.title}</Title>
            
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <div>
                    <Avatar icon={<UserOutlined />} style={{ marginRight: '10px' }} />
                    <Text strong>{post.author}</Text>
                    <Divider type="vertical" />
                    <Text type="secondary"><CalendarOutlined style={{ marginRight: '5px' }}/> {new Date(post.createdAt).toLocaleDateString()}</Text>
                </div>
                
                {isOwner && (
                    <div>
                        <Button icon={<EditOutlined />} onClick={() => navigate(`/edit/${post._id}`)} style={{ marginRight: '10px' }}>Edit</Button>
                        <Popconfirm title="Delete this post?" onConfirm={handleDelete}>
                            <Button danger icon={<DeleteOutlined />}>Delete</Button>
                        </Popconfirm>
                    </div>
                )}
            </div>

            <Divider />

            <div style={{ fontSize: '18px', lineHeight: '1.8', whiteSpace: 'pre-wrap' }}>
                {post.content}
            </div>
        </div>
    );
};

export default SingleBlog;
