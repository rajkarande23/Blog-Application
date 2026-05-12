import React, { useState, useEffect } from 'react';
import { Form, Input, Button, Typography, message, Card, Spin } from 'antd';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../services/api';

const { Title } = Typography;

const CreateEditBlog = () => {
    const [form] = Form.useForm();
    const [loading, setLoading] = useState(false);
    const [fetching, setFetching] = useState(false);
    const navigate = useNavigate();
    const { id } = useParams();
    const isEditMode = !!id;

    useEffect(() => {
        if (isEditMode) {
            const fetchPost = async () => {
                setFetching(true);
                try {
                    const res = await api.get(`/posts/${id}`);
                    form.setFieldsValue({
                        title: res.data.title,
                        content: res.data.content
                    });
                } catch (err) {
                    message.error('Failed to fetch post details');
                    navigate('/dashboard');
                } finally {
                    setFetching(false);
                }
            };
            fetchPost();
        }
    }, [id, form, isEditMode, navigate]);

    const onFinish = async (values) => {
        setLoading(true);
        try {
            if (isEditMode) {
                await api.put(`/posts/${id}`, values);
                message.success('Post updated successfully!');
            } else {
                await api.post('/posts', values);
                message.success('Post created successfully!');
            }
            navigate('/dashboard');
        } catch (err) {
            message.error(err.response?.data?.message || 'Something went wrong');
        } finally {
            setLoading(false);
        }
    };

    if (fetching) return <div style={{ textAlign: 'center', marginTop: '50px' }}><Spin size="large" /></div>;

    return (
        <div className="container" style={{ marginTop: '30px', maxWidth: '800px' }}>
            <Card>
                <Title level={2} style={{ textAlign: 'center', marginBottom: '30px' }}>
                    {isEditMode ? 'Edit Blog Post' : 'Create New Blog Post'}
                </Title>
                <Form form={form} layout="vertical" onFinish={onFinish} size="large">
                    <Form.Item 
                        name="title" 
                        label="Title" 
                        rules={[{ required: true, message: 'Please enter a title' }]}
                    >
                        <Input placeholder="Enter blog title" />
                    </Form.Item>

                    <Form.Item 
                        name="content" 
                        label="Content" 
                        rules={[{ required: true, message: 'Please enter some content' }]}
                    >
                        <Input.TextArea placeholder="Write your blog content here..." rows={10} />
                    </Form.Item>

                    <Form.Item>
                        <Button type="primary" htmlType="submit" loading={loading} style={{ width: '100%' }}>
                            {isEditMode ? 'Update Post' : 'Publish Post'}
                        </Button>
                    </Form.Item>
                </Form>
            </Card>
        </div>
    );
};

export default CreateEditBlog;
