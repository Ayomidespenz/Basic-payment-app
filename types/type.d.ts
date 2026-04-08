import { TextInputProps, TouchableOpacityProps } from "react-native";

declare interface ButtonProps extends TouchableOpacityProps{
    title: String;
    bgVariant?: "primary" | "secondary" | "danger" | "outline" | "success";
    textVariant?: "primary" | "default" | "secondary" | "danger" | "success";
    IconLeft?: React.ComponentType<any>;
    IconRight?: React.ComponentType<any>;
    className?: string;
}

declare interface InputFieldProps extends TextInputProps {
    label: string;
    icon?: any;
    iconRight?: any;
    secureTextEntry?: boolean;
    labelStyle?: string;
    containerStyle?: string;
    inputStyle?: string;
    iconStyle?: string;
    className?: string;
}

// ─── Auth Types ───

declare interface User {
    id: number;
    name: string;
    email: string;
    phone: string;
    role: string;
    is_active: boolean;
    created_at: string;
    updated_at: string;
}

declare interface RegisterPayload {
    name: string;
    email: string;
    password: string;
    password_confirmation: string;
    phone: string;
    role: string;
}

declare interface AuthResponse {
    message: string;
    user: User;
    token: string;
    token_type: string;
    expires_in: number;
}

declare interface ApiErrorResponse {
    message: string;
    errors?: Record<string, string[]>;
}

// ─── Product Types ───

declare interface Vendor {
    id: number;
    name: string;
    email: string;
    phone: string;
    email_verified_at: string | null;
    profile_image: string | null;
    role: string;
    is_active: number;
    created_at: string;
    updated_at: string;
    deleted_at: string | null;
}

declare interface Category {
    id: number;
    name: string;
    slug: string;
    description: string;
    image_url: string | null;
    parent_id: number | null;
    is_active: number;
    created_at: string;
    updated_at: string;
    deleted_at: string | null;
}

declare interface Review {
    id?: number;
    user_id?: number;
    product_id?: number;
    rating?: number;
    comment?: string;
    created_at?: string;
    updated_at?: string;
}

declare interface Product {
    id: number;
    user_id: number;
    category_id: number;
    name: string;
    slug: string;
    description: string;
    price: string;
    original_price: string;
    stock: number;
    sku: string;
    image_url: string;
    images: string | null;
    rating: string;
    reviews_count: number;
    is_featured: number;
    is_active: number;
    created_at: string;
    updated_at: string;
    deleted_at: string | null;
    reviews?: Review[];
    vendor?: Vendor;
    category?: Category;
}

declare interface ProductsResponse {
    current_page: number;
    data: Product[];
    first_page_url: string;
    from: number;
    last_page: number;
    last_page_url: string;
    links: Array<{
        url: string | null;
        label: string;
        page: number | null;
        active: boolean;
    }>;
    next_page_url: string | null;
    path: string;
    per_page: number;
    prev_page_url: string | null;
    to: number;
    total: number;
}

declare interface ProductDetailResponse {
    id: number;
    user_id: number;
    category_id: number;
    name: string;
    slug: string;
    description: string;
    price: string;
    original_price: string;
    stock: number;
    sku: string;
    image_url: string;
    images: string | null;
    rating: string;
    reviews_count: number;
    is_featured: number;
    is_active: number;
    created_at: string;
    updated_at: string;
    deleted_at: string | null;
    reviews: Review[];
    vendor: Vendor;
    category: Category;
}

declare interface CreateProductPayload {
    category_id: number;
    name: string;
    description: string;
    price: number;
    original_price: number;
    stock: number;
    sku: string;
    image_url: string;
}