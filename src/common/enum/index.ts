export enum Gender {
    male = 'male',
    female = 'female'
}

export enum CefrLevel {
    a1 = 'a1',
    a2 = 'a2',
    b1 = 'b1',
    b2 = 'b2',
    c1 = 'c1',
    c2 = 'c2',
}

export enum Roles {
    SUPERADMIN = 'superadmin'
}

// RolesGuard: foydalanuvchi faqat o'z yozuviga (:id === user.sub) kira oladi
export const SELF_ID = 'ID';
