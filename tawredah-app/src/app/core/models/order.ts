
export interface IOrder {
    id: string;
    from: string;
    to: string;
    price: number;
    dueDate: any;
    items: number;
    status: "Review" | "Production" | "Shipping" | "Done" | "Pending" | "Failed";
}
