export interface CurrentUserPayload {
    userId: string;
    email: string;
    role: string;
}
export declare const CurrentUser: any;
export declare const ROLES_KEY = "roles";
export declare const Roles: (...roles: string[]) => any;
