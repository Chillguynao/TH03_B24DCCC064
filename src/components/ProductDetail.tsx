import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useProductContext } from '../contexts/ProductContext';

const ProductDetail: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const { state } = useProductContext();
    const navigate = useNavigate();

    const product = state.products.find(p => p.id === Number(id));

    if (!product) {
        return (
            <div style={{ padding: '2rem', textAlign: 'center' }}>
                <h2>Không tìm thấy sản phẩm</h2>
                <button
                    onClick={() => navigate('/')}
                    style={{ padding: '0.5rem 1rem', marginTop: '1rem' }}
                >
                    Quay lại
                </button>
            </div>
        );
    }

    return (
        <div style={{ padding: '2rem', maxWidth: '800px', margin: '0 auto' }}>
            <h2>Chi tiết sản phẩm</h2>
            <div style={{ 
                border: '1px solid #ddd',
                padding: '2rem',
                borderRadius: '8px',
                marginTop: '1rem'
            }}>
                <h3>{product.ten}</h3>
                <p><strong>Danh mục:</strong> {product.danhMuc}</p>
                <p><strong>Giá:</strong> {product.gia.toLocaleString()} VNĐ</p>
                <p><strong>Số lượng:</strong> {product.soLuong}</p>
                <p><strong>Mô tả:</strong> {product.moTa}</p>
                <button
                    onClick={() => navigate('/')}
                    style={{ 
                        padding: '0.5rem 1rem',
                        marginTop: '1rem',
                        background: '#007bff',
                        color: 'white',
                        border: 'none',
                        borderRadius: '4px'
                    }}
                >
                    Quay lại
                </button>
            </div>
        </div>
    );
};

export default ProductDetail;