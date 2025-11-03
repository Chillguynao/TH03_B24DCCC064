import React from 'react';
import { Link } from 'react-router-dom';

const Navbar: React.FC = () => {
    return (
        <nav style={{
            padding: '1rem',
            background: '#333',
            color: 'white'
        }}>
            <ul style={{
                listStyle: 'none',
                display: 'flex',
                gap: '2rem',
                margin: 0,
                padding: 0
            }}>
                <li>
                    <Link to="/" style={{ color: 'white', textDecoration: 'none' }}>
                        Trang chủ
                    </Link>
                </li>
                <li>
                    <Link to="/add" style={{ color: 'white', textDecoration: 'none' }}>
                        Thêm sản phẩm
                    </Link>
                </li>
            </ul>
        </nav>
    );
};

export default Navbar;