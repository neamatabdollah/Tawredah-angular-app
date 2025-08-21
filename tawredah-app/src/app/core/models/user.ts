import { IOrder } from "./order";
import { IProduct } from "./product";

export interface IUser {
    id: string;
    firstName: string;
    lastName: string;
    businessName: string;
    email: string;
    businessPhoneNumber: string;
    personalPhoneNumber: string;
    address: Array<{
        government: string;
        city: string;
        street: string;
        building: string;
    }>;
    avatarUrl?: string;
    role: 'user' | 'factory';
    subscribe?: boolean;
    productsList?: IProduct[]; // Factory
    ordersList?: IOrder[]; // Factory & User
    rate?: number; // Factory
    wishListProducts?: IProduct[]; // User
    cartProducts?: IProduct[]; // User
}
