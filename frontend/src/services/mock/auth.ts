import type { AuthService, User, Role } from '@/features/auth/types';
type Account = User & { digest:string };
const key='creatorhub.demo.accounts.v1', sessionKey='creatorhub.demo.session.v1', recoveryKey='creatorhub.demo.recovery.v1';
const normalize=(s:string)=>s.trim().toLowerCase();
const read=():Account[]=>JSON.parse(localStorage.getItem(key)||'[]');
const save=(a:Account[])=>localStorage.setItem(key,JSON.stringify(a));
const publicUser=({email,name,role,verified,onboarded,profile}:Account):User=>({email,name,role,verified,onboarded,profile});
async function digest(password:string){const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(password));return Array.from(new Uint8Array(b),x=>x.toString(16).padStart(2,'0')).join('');}
function current(){const a=read().find(a=>a.email===sessionStorage.getItem(sessionKey));if(!a)throw Error('Please log in first.');return a;}
function update(a:Account){save(read().map(x=>x.email===a.email?a:x));return publicUser(a);}
function enter(a:Account){sessionStorage.setItem(sessionKey,a.email);return publicUser(a);}
function validate(password:string){if(password.length<8)throw Error('Use at least 8 characters.');}
export const auth:AuthService={
 async register(name,email,password,role){email=normalize(email);validate(password);if(!name.trim()||!/^\S+@\S+\.\S+$/.test(email))throw Error('Enter a valid name and email.');if(read().some(a=>a.email===email)||['brand','creator','admin'].some(r=>email===`${r}@example.test`))throw Error('Account already exists.');const a={name:name.trim(),email,role,verified:false,onboarded:false,digest:await digest(password)};save([...read(),a]);return enter(a);},
 async login(email,password){email=normalize(email);let a=read().find(a=>a.email===email);const role=(['brand','creator','admin'] as Role[]).find(r=>email===`${r}@example.test`);if(!a&&role&&password==='Demo1234!'){a={email,name:`Demo ${role}`,role,verified:true,onboarded:role==='admin',digest:await digest(password)};save([...read(),a]);}if(!a||a.digest!==await digest(password))throw Error('Invalid email or password.');return enter(a);},
 session(){try{return publicUser(current());}catch{return null;}},
 logout(){sessionStorage.removeItem(sessionKey);},
 async verify(code){if(code!=='123456')throw Error('Incorrect demonstration code.');return update({...current(),verified:true});},
 async recover(email){sessionStorage.setItem(recoveryKey,normalize(email));},
 async reset(email,code,password){email=normalize(email);validate(password);if(code!=='123456'||sessionStorage.getItem(recoveryKey)!==email)throw Error('Request a recovery code first.');const a=read().find(a=>a.email===email);if(!a)throw Error('No local demonstration account found.');update({...a,digest:await digest(password)});sessionStorage.removeItem(recoveryKey);if(sessionStorage.getItem(sessionKey)===email)this.logout();},
 async onboard(profile){const a=current();if(!a.verified||a.role==='admin')throw Error('Onboarding unavailable.');return update({...a,profile,onboarded:true});}
};
export function destination(u:User){return !u.verified?'/verify-email':u.role==='admin'?'/admin/dashboard':u.onboarded?`/${u.role}/dashboard`:`/${u.role}/onboarding`;}

export function listDemoUsers():User[]{return read().map(publicUser);}

export function updateDemoName(name:string){if(!name.trim())throw Error('Enter a display name.');return update({...current(),name:name.trim()});}
export async function changeDemoPassword(oldPassword:string,newPassword:string){validate(newPassword);const a=current();if(a.digest!==await digest(oldPassword))throw Error('Current password is incorrect.');if(current().email!==a.email)throw Error('Session changed.');update({...current(),digest:await digest(newPassword)});}
