import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useProductContext } from '../contexts/ProductContext';
import { Category } from '../types/product';

interface FormErrors {
    ten?: string;
    gia?: string;
    soLuong?: string;
    danhMuc?: string;
}

const AddProduct: React.FC = () => {
    const { dispatch } = useProductContext();
    const navigate = useNavigate();
    const [errors, setErrors] = useState<FormErrors>({});
    const [formData, setFormData] = useState({
        ten: '',
        danhMuc: '' as Category,
        gia: '',
        soLuong: '',
        moTa: ''
    });

    const validateForm = (): boolean => {
        const newErrors: FormErrors = {};
        
        if (!formData.ten || formData.ten.length < 3) {
            newErrors.ten = 'Tên sản phẩm phải có ít nhất 3 ký tự';
        }
        
        if (!formData.gia || Number(formData.gia) <= 0) {
            newErrors.gia = 'Giá phải là số dương';
        }
        
        if (!formData.soLuong || Number(formData.soLuong) <= 0 || !Number.isInteger(Number(formData.soLuong))) {
            newErrors.soLuong = 'Số lượng phải là số nguyên dương';
        }
        
        if (!formData.danhMuc) {
            newErrors.danhMuc = 'Vui lòng chọn danh mục';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        
        if (validateForm()) {
            dispatch({
                type: 'ADD_PRODUCT',
                payload: {
                    ...formData,
                    gia: Number(formData.gia),
                    soLuong: Number(formData.soLuong)
                }
            });
            navigate('/');
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        setFormData(prev => ({
            ...prev,
            [e.target.name]: e.target.value
        }));
    };

    return (
        <div style={{ padding: '2rem', maxWidth: '600px', margin: '0 auto' }}>
            <h2>Thêm sản phẩm mới</h2>
            <form onSubmit={handleSubmit} style={{ marginTop: '2rem' }}>
                <div style={{ marginBottom: '1rem' }}>
                    <label style={{ display: 'block', marginBottom: '0.5rem' }}>
                        Tên sản phẩm:
                        <input
                            type="text"
                            name="ten"
                            value={formData.ten}
                            onChange={handleChange}
                            style={{ 
                                display: 'block',
                                width: '100%',
                                padding: '0.5rem',
                                marginTop: '0.25rem'
                            }}
                        />
                    </label>
                    {errors.ten && <span style={{ color: 'red', fontSize: '0.875rem' }}>{errors.ten}</span>}
                </div>

                <div style={{ marginBottom: '1rem' }}>
                    <label style={{ display: 'block', marginBottom: '0.5rem' }}>
                        Danh mục:
                        <select
                            name="danhMuc"
                            value={formData.danhMuc}
                            onChange={handleChange}
                            style={{ 
                                display: 'block',
                                width: '100%',
                                padding: '0.5rem',
                                marginTop: '0.25rem'
                            }}
                        >
                            <option value="">Chọn danh mục</option>
                            <option value="Điện tử">Điện tử</option>
                            <option value="Quần áo">Quần áo</option>
                            <option value="Đồ ăn">Đồ ăn</option>
                            <option value="Sách">Sách</option>
                            <option value="Khác">Khác</option>
                        </select>
                    </label>
                    {errors.danhMuc && <span style={{ color: 'red', fontSize: '0.875rem' }}>{errors.danhMuc}</span>}
                </div>

                <div style={{ marginBottom: '1rem' }}>
                    <label style={{ display: 'block', marginBottom: '0.5rem' }}>
                        Giá:
                        <input
                            type="number"
                            name="gia"
                            value={formData.gia}
                            onChange={handleChange}
                            style={{ 
                                display: 'block',
                                width: '100%',
                                padding: '0.5rem',
                                marginTop: '0.25rem'
                            }}
                        />
                    </label>
                    {errors.gia && <span style={{ color: 'red', fontSize: '0.875rem' }}>{errors.gia}</span>}
                </div>

                <div style={{ marginBottom: '1rem' }}>
                    <label style={{ display: 'block', marginBottom: '0.5rem' }}>
                        Số lượng:
                        <input
                            type="number"
                            name="soLuong"
                            value={formData.soLuong}
                            onChange={handleChange}
                            style={{ 
                                display: 'block',
                                width: '100%',
                                padding: '0.5rem',
                                marginTop: '0.25rem'
                            }}
                        />
                    </label>
                    {errors.soLuong && <span style={{ color: 'red', fontSize: '0.875rem' }}>{errors.soLuong}</span>}
                </div>

                <div style={{ marginBottom: '1rem' }}>
                    <label style={{ display: 'block', marginBottom: '0.5rem' }}>
                        Mô tả:
                        <textarea
                            name="moTa"
                            value={formData.moTa}
                            onChange={handleChange}
                            style={{ 
                                display: 'block',
                                width: '100%',
                                padding: '0.5rem',
                                marginTop: '0.25rem',
                                minHeight: '100px'
                            }}
                        />
                    </label>
                </div>

                <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
                    <button
                        type="submit"
                        style={{
                            padding: '0.5rem 1rem',
                            background: '#28a745',
                            color: 'white',
                            border: 'none',
                            borderRadius: '4px'
                        }}
                    >
                        Thêm sản phẩm
                    </button>
                    <button
                        type="button"
                        onClick={() => navigate('/')}
                        style={{
                            padding: '0.5rem 1rem',
                            background: '#6c757d',
                            color: 'white',
                            border: 'none',
                            borderRadius: '4px'
                        }}
                    >
                        Hủy
                    </button>
                </div>
            </form>
        </div>
    );
};

export default AddProduct;