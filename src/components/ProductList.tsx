import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useProductContext } from '../contexts/ProductContext';
import { Category } from '../types/product';

const ProductList: React.FC = () => {
    const { state, dispatch } = useProductContext();
    const navigate = useNavigate();

    const itemsPerPage = 6;
    const maxPage = Math.ceil(
        state.products
            .filter(product => 
                (state.selectedCategory === 'all' || product.danhMuc === state.selectedCategory) &&
                product.ten.toLowerCase().includes(state.searchTerm.toLowerCase()) &&
                product.gia >= state.priceRange.min &&
                product.gia <= state.priceRange.max
            ).length / itemsPerPage
    );

    const categories: (Category | 'all')[] = ['all', 'Điện tử', 'Quần áo', 'Đồ ăn', 'Sách', 'Khác'];

    const filteredProducts = state.products
        .filter(product => 
            (state.selectedCategory === 'all' || product.danhMuc === state.selectedCategory) &&
            product.ten.toLowerCase().includes(state.searchTerm.toLowerCase()) &&
            product.gia >= state.priceRange.min &&
            product.gia <= state.priceRange.max
        )
        .slice((state.currentPage - 1) * itemsPerPage, state.currentPage * itemsPerPage);

    const handleDelete = (id: number) => {
        if (window.confirm('Bạn có chắc chắn muốn xóa sản phẩm này?')) {
            dispatch({ type: 'DELETE_PRODUCT', payload: id });
        }
    };

    return (
        <div style={{ padding: '2rem' }}>
            <div style={{ marginBottom: '2rem' }}>
                <input
                    type="text"
                    placeholder="Tìm kiếm sản phẩm..."
                    value={state.searchTerm}
                    onChange={(e) => dispatch({ type: 'SET_SEARCH', payload: e.target.value })}
                    style={{ padding: '0.5rem', marginRight: '1rem', width: '200px' }}
                />
                <select
                    value={state.selectedCategory}
                    onChange={(e) => dispatch({ type: 'SET_CATEGORY', payload: e.target.value as Category | 'all' })}
                    style={{ padding: '0.5rem', marginRight: '1rem' }}
                >
                    {categories.map(cat => (
                        <option key={cat} value={cat}>
                            {cat === 'all' ? 'Tất cả danh mục' : cat}
                        </option>
                    ))}
                </select>
                <div style={{ marginTop: '1rem' }}>
                    <input
                        type="number"
                        placeholder="Giá tối thiểu"
                        value={state.priceRange.min === 0 ? '' : state.priceRange.min}
                        onChange={(e) => dispatch({
                            type: 'SET_PRICE_RANGE',
                            payload: {
                                ...state.priceRange,
                                min: e.target.value ? Number(e.target.value) : 0
                            }
                        })}
                        style={{ padding: '0.5rem', marginRight: '1rem', width: '150px' }}
                    />
                    <input
                        type="number"
                        placeholder="Giá tối đa"
                        value={state.priceRange.max === Infinity ? '' : state.priceRange.max}
                        onChange={(e) => dispatch({
                            type: 'SET_PRICE_RANGE',
                            payload: {
                                ...state.priceRange,
                                max: e.target.value ? Number(e.target.value) : Infinity
                            }
                        })}
                        style={{ padding: '0.5rem', width: '150px' }}
                    />
                </div>
            </div>

            <div style={{ 
                display: 'grid', 
                gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', 
                gap: '2rem' 
            }}>
                {filteredProducts.map(product => (
                    <div key={product.id} style={{
                        border: '1px solid #ddd',
                        padding: '1rem',
                        borderRadius: '8px'
                    }}>
                        <h3>{product.ten}</h3>
                        <p>Danh mục: {product.danhMuc}</p>
                        <p>Giá: {product.gia.toLocaleString()} VNĐ</p>
                        <p>Số lượng: {product.soLuong}</p>
                        <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                            <button
                                onClick={() => navigate(`/products/${product.id}`)}
                                style={{ padding: '0.5rem 1rem', background: '#007bff', color: 'white', border: 'none', borderRadius: '4px' }}
                            >
                                Chi tiết
                            </button>
                            <button
                                onClick={() => navigate(`/edit/${product.id}`)}
                                style={{ padding: '0.5rem 1rem', background: '#ffc107', color: 'black', border: 'none', borderRadius: '4px' }}
                            >
                                Sửa
                            </button>
                            <button
                                onClick={() => handleDelete(product.id)}
                                style={{ padding: '0.5rem 1rem', background: '#dc3545', color: 'white', border: 'none', borderRadius: '4px' }}
                            >
                                Xóa
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            <div style={{ marginTop: '2rem', display: 'flex', justifyContent: 'center', gap: '1rem' }}>
                <button
                    onClick={() => dispatch({ type: 'SET_PAGE', payload: state.currentPage - 1 })}
                    disabled={state.currentPage === 1}
                    style={{ padding: '0.5rem 1rem' }}
                >
                    sau
                </button>
                <span style={{ padding: '0.5rem 1rem' }}>
                    Trang {state.currentPage} / {maxPage}
                </span>
                <button
                    onClick={() => dispatch({ type: 'SET_PAGE', payload: state.currentPage + 1 })}
                    disabled={state.currentPage === maxPage}
                    style={{ padding: '0.5rem 1rem' }}
                >
                    Tiếp tục
                </button>
            </div>
        </div>
    );
};

export default ProductList;