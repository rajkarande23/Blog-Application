import React, { useContext } from 'react';
import { Layout, Menu, Button } from 'antd';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { EditOutlined, LogoutOutlined, DashboardOutlined, LoginOutlined, UserAddOutlined, HomeOutlined } from '@ant-design/icons';

const { Header } = Layout;

const Navbar = () => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();
    const location = useLocation();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const getMenuItems = () => {
        const items = [
            { key: '/', icon: <HomeOutlined />, label: <Link to="/">Home</Link> }
        ];

        if (user) {
            items.push(
                { key: '/dashboard', icon: <DashboardOutlined />, label: <Link to="/dashboard">Dashboard</Link> },
                { key: '/create', icon: <EditOutlined />, label: <Link to="/create">Create Blog</Link> }
            );
        }

        return items;
    };

    return (
        <Header style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: '#fff', padding: '0 20px', boxShadow: '0 2px 8px rgba(0,0,0,0.06)', zIndex: 1, position: 'sticky', top: 0 }}>
            <div className="logo" style={{ fontSize: '20px', fontWeight: 'bold', color: '#1677ff' }}>
                <Link to="/" style={{ color: 'inherit', textDecoration: 'none' }}>BlogApp</Link>
            </div>
            
            <Menu 
                mode="horizontal" 
                selectedKeys={[location.pathname]} 
                items={getMenuItems()} 
                style={{ flex: 1, minWidth: 0, borderBottom: 'none', justifyContent: 'center' }} 
            />

            <div className="auth-buttons">
                {user ? (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                        <span style={{ fontWeight: 500 }}>Hello, {user.name}</span>
                        <Button type="primary" danger icon={<LogoutOutlined />} onClick={handleLogout}>
                            Logout
                        </Button>
                    </div>
                ) : (
                    <div style={{ display: 'flex', gap: '10px' }}>
                        <Button type="text" icon={<LoginOutlined />} onClick={() => navigate('/login')}>Login</Button>
                        <Button type="primary" icon={<UserAddOutlined />} onClick={() => navigate('/register')}>Register</Button>
                    </div>
                )}
            </div>
        </Header>
    );
};

export default Navbar;
