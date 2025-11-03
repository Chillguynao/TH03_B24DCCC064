export type Category = 'Điện tử' | 'Quần áo' | 'Đồ ăn' | 'Sách' | 'Khác';

export interface Product {
    id: number;
    ten: string;
    danhMuc: Category;
    gia: number;
    soLuong: number;
    moTa: string;
}

export interface ProductState {
    products: Product[];
    currentPage: number;
    searchTerm: string;
    selectedCategory: Category | 'all';
    priceRange: {
        min: number;
        max: number;
    };
}

export type ProductAction =
    | { type: 'ADD_PRODUCT'; payload: Omit<Product, 'id'> }
    | { type: 'UPDATE_PRODUCT'; payload: Product }
    | { type: 'DELETE_PRODUCT'; payload: number }
    | { type: 'SET_PAGE'; payload: number }
    | { type: 'SET_SEARCH'; payload: string }
    | { type: 'SET_CATEGORY'; payload: Category | 'all' }
    | { type: 'SET_PRICE_RANGE'; payload: { min: number; max: number } };