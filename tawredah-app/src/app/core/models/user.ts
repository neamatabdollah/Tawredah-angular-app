export interface IUser {
    id: string;
    firstName: string;
    lastName: string;
    businessName: string;
    email: string;
    businessPhoneNumber: string;
    personalPhoneNumber: string;
    address: [
        {
            government: '',
            city: '',
            street: '',
            building: ''
        }
    ];
    avatarUrl?: string;
    role: 'user' | 'factory';
    subscribe?: boolean;
    products: [{}];
}
