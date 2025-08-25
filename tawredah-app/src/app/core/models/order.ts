import { IProduct } from "./product";
import { IUser } from "./user";

export interface IOrder {
    id: string;
    from: IUser;
    to: IUser;
    price: {
        subtotal: number;
        shipping: number;
        total: number;
    };
    dueDate: any;
    items: number;
    status: "Review" | "Production" | "Shipping" | "Done" | "Pending" | "Failed";
    products: IProduct[];
    paymentMethod: "Cash on Delivery" | "Credit Card";
}
