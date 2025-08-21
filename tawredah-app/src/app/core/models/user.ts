export interface IUser {
    id: string;
    firstName: string;
    lastName: string;
    businessName: string;
    email: string;
    businessPhoneNumber: string;
    personalPhoneNumber: string;
    addresses: [{
        government: string;
        city: string;
        street: string;
        building: string;
    }];
    paymentMethods?:[{
        cardNumber:string,
        securityCode:string,
        expiryDate:string
    }]
    avatarUrl?: string;
    role: 'user' | 'factory';
    subscribe?: boolean;
    products: [{}];
}
