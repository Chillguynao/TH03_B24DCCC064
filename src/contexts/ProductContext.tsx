import React, { createContext, useContext, useReducer } from 'react';
import { Product, ProductState, ProductAction, Category } from '../types/product';

const initialProducts: Product[] = [
    {
        id: 1,
        ten: 'iPhone 15 Pro',
        danhMuc: 'Điện tử',
        gia: 25000000,
        soLuong: 10,
        moTa: 'Điện thoại iPhone thế hệ mới nhất'
    },
    {
        id: 2,
        ten: 'Áo Thun Nam',
        danhMuc: 'Quần áo',
        gia: 150000,
        soLuong: 50,
        moTa: 'Áo thun cotton cao cấp'
    },
    {
        id: 3,
        ten: 'Sách Lập Trình React',
        danhMuc: 'Sách',
        gia: 300000,
        soLuong: 20,
        moTa: 'Sách học lập trình React từ cơ bản đến nâng cao'
    },
    {
        id: 4,
        ten: 'Bánh Mì Thịt',
        danhMuc: 'Đồ ăn',
        gia: 25000,
        soLuong: 100,
        moTa: 'Bánh mì thịt nguội truyền thống'
    },
    {
        id: 5,
        ten: 'Laptop Dell XPS',
        danhMuc: 'Điện tử',
        gia: 35000000,
        soLuong: 5,
        moTa: 'Laptop cao cấp cho doanh nhân'
    },
    {
        id: 6,
        ten: 'Quần Jean Nam',
        danhMuc: 'Quần áo',
        gia: 450000,
        soLuong: 30,
        moTa: 'Quần jean nam form regular fit'
    },
    {
        id: 7,
        ten: 'Sách Harry Potter',
        danhMuc: 'Sách',
        gia: 200000,
        soLuong: 15,
        moTa: 'Trọn bộ Harry Potter tiếng Việt'
    },
    {
        id: 8,
        ten: 'Pizza Hải Sản',
        danhMuc: 'Đồ ăn',
        gia: 180000,
        soLuong: 25,
        moTa: 'Pizza hải sản size lớn'
    },
    {
        id: 9,
        ten: 'Tai Nghe Sony',
        danhMuc: 'Điện tử',
        gia: 5000000,
        soLuong: 12,
        moTa: 'Tai nghe chống ồn cao cấp'
    },
    {
        id: 10,
        ten: 'Áo Khoác Nữ',
        danhMuc: 'Quần áo',
        gia: 650000,
        soLuong: 20,
        moTa: 'Áo khoác nữ phong cách Hàn Quốc'
    }
];

const initialState: ProductState = {
    products: initialProducts,
    currentPage: 1,
    searchTerm: '',
    selectedCategory: 'all',
    priceRange: {
        min: 0,
        max: Infinity
    }
};

const ProductContext = createContext<{
    state: ProductState;
    dispatch: React.Dispatch<ProductAction>;
} | undefined>(undefined);

const productReducer = (state: ProductState, action: ProductAction): ProductState => {
    switch (action.type) {
        case 'ADD_PRODUCT':
            const newId = Math.max(...state.products.map(p => p.id)) + 1;
            return {
                ...state,
                products: [...state.products, { ...action.payload, id: newId }]
            };
        case 'UPDATE_PRODUCT':
            return {
                ...state,
                products: state.products.map(product =>
                    product.id === action.payload.id ? action.payload : product
                )
            };
        case 'DELETE_PRODUCT':
            return {
                ...state,
                products: state.products.filter(product => product.id !== action.payload)
            };
        case 'SET_PAGE':
            return {
                ...state,
                currentPage: action.payload
            };
        case 'SET_SEARCH':
            return {
                ...state,
                searchTerm: action.payload,
                currentPage: 1
            };
        case 'SET_CATEGORY':
            return {
                ...state,
                selectedCategory: action.payload,
                currentPage: 1
            };
        case 'SET_PRICE_RANGE':
            return {
                ...state,
                priceRange: action.payload,
                currentPage: 1
            };
        default:
            return state;
    }
};

export const ProductProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(productReducer, initialState);

    return (
        <ProductContext.Provider value={{ state, dispatch }}>
            {children}
        </ProductContext.Provider>
    );
};

export const useProductContext = () => {
    const context = useContext(ProductContext);
    if (context === undefined) {
        throw new Error('useProductContext must be used within a ProductProvider');
    }
    return context;
};