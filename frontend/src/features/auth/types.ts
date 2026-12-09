export type Role = 'brand' | 'creator' | 'admin';
export type User = { email: string; name: string; role: Role; verified: boolean; onboarded: boolean; profile?: Record<string,string> };
export interface AuthService {
 register(name:string,email:string,password:string,role:Exclude<Role,'admin'>): Promise<User>;
 login(email:string,password:string): Promise<User>;
 session(): User | null;
 logout(): void;
 verify(code:string): Promise<User>;
 recover(email:string): Promise<void>;
 reset(email:string,code:string,password:string): Promise<void>;
 onboard(profile:Record<string,string>): Promise<User>;
}
