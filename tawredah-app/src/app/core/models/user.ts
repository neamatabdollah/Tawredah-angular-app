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
    products: [{}];
}
