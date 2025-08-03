export interface IUser {
    id:string;
    firstName: string;
    lsatName: string;
    businessName: string;
    email: string;
    password: string;
    businessPhone: string;
    personalPhone: string;
    address: [{ government: '' },
        { city: '' },
        { street: '' },
        { bulding: '' }];
    avatarUrl: string;
    role:'user' | 'supplier';
    token: false;
    verified: false;
    subscribe?: false;
    products:[{}];
}
