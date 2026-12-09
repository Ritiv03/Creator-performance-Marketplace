import type {User} from '@/features/auth/types';
import {creatorService} from '@/features/creator/service';
import {submissionService} from '@/features/submissions/service';
import {readFinance} from '@/features/finance/service';
export type Notice={id:string;category:'Campaign'|'Finance'|'Support';text:string};
export type Ticket={id:string;email:string;subject:string;body:string;date:string;status:'Open'|'Resolved';reply:string};
export type Preferences={Campaign:boolean;Finance:boolean;Support:boolean};
const prefix='creatorhub.demo.support.v1.';
export function preferences(email:string):Preferences{return JSON.parse(localStorage.getItem(prefix+'prefs.'+email)||'{"Campaign":true,"Finance":true,"Support":true}');}
export function savePreferences(email:string,p:Preferences){localStorage.setItem(prefix+'prefs.'+email,JSON.stringify(p));}
export function tickets():Ticket[]{return JSON.parse(localStorage.getItem(prefix+'tickets')||'[]');}
export function saveTickets(rows:Ticket[]){localStorage.setItem(prefix+'tickets',JSON.stringify(rows));}
export function readIds(email:string):string[]{return JSON.parse(localStorage.getItem(prefix+'read.'+email)||'[]');}
export function markRead(email:string,ids:string[]){localStorage.setItem(prefix+'read.'+email,JSON.stringify([...new Set([...readIds(email),...ids])]));}
export function notices(user:User):Notice[]{const rows:Notice[]=[];const add=(id:string,category:Notice['category'],text:string)=>rows.push({id,category,text});for(const {brandEmail,campaign:c} of creatorService.opportunities()){for(const a of c.applications){if(user.role==='admin'||brandEmail===user.email||a.creatorEmail===user.email)add(`application:${brandEmail}:${c.id}:${a.id}:${a.status}`,'Campaign',`${c.title}: application ${a.status.toLowerCase()}`);}}for(const s of submissionService.read()){if(user.role==='admin'||s.brandEmail===user.email||s.creatorEmail===user.email)add(`submission:${s.id}:${s.status}:${s.verification}`,'Campaign',`${s.title}: ${s.status}, verification ${s.verification}`);}for(const w of readFinance(user.email).withdrawals)add(`withdrawal:${w.id}:${w.status}`,'Finance',`Withdrawal ${w.status.toLowerCase()}`);for(const d of readFinance(user.email).deposits)add(`deposit:${d.id}`,'Finance','Simulated deposit recorded');for(const t of tickets()){if(user.role==='admin'||t.email===user.email)add(`ticket:${t.id}:${t.status}`,'Support',`${t.subject}: ${t.status}`);}const p=preferences(user.email);return rows.filter(n=>p[n.category]);}
