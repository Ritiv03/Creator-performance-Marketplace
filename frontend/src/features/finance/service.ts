import {brandService} from '@/features/campaigns/service';
import {creatorService} from '@/features/creator/service';
import {submissionService} from '@/features/submissions/service';
export const paise=(n:number)=>Math.round(n*100);
export function rewards(){return creatorService.opportunities().flatMap(({brandEmail,campaign:c})=>{let remaining=paise(c.budget);return submissionService.read().filter(s=>s.brandEmail===brandEmail&&s.campaignId===c.id&&s.status==='Approved').sort((a,b)=>a.created.localeCompare(b.created)||a.id.localeCompare(b.id)).map(s=>{const gross=Math.max(0,Math.round(s.eligible*c.rate*100));const amount=s.verification==='Verified'?Math.min(remaining,gross):0;remaining-=amount;return {id:s.id,brandEmail,creatorEmail:s.creatorEmail,campaignId:c.id,title:c.title,status:s.verification,estimate:gross,amount};});});}
export function wallet(email:string){const data=brandService.read(email);const rows=rewards().filter(r=>r.brandEmail===email);const spent=rows.reduce((n,r)=>n+r.amount,0);const reserved=data.campaigns.filter(c=>c.status==='Active'||c.status==='Paused').reduce((n,c)=>n+Math.max(0,paise(c.budget)-rows.filter(r=>r.campaignId===c.id).reduce((a,r)=>a+r.amount,0)),0);return {funds:paise(data.funds),spent,reserved,available:paise(data.funds)-spent-reserved,rows};}
export type Withdrawal={id:string;amount:number;method:string;date:string;status:'Requested'|'Paid'};
export type FinanceData={method:string;withdrawals:Withdrawal[];deposits:{id:string;amount:number;date:string}[]};
const key=(email:string)=>`creatorhub.demo.finance.v1.${email}`;
export function readFinance(email:string):FinanceData{return JSON.parse(localStorage.getItem(key(email))||'{"method":"","withdrawals":[],"deposits":[]}') as FinanceData;}
export function saveFinance(email:string,data:FinanceData){localStorage.setItem(key(email),JSON.stringify(data));}
export function earnings(email:string){const rows=rewards().filter(r=>r.creatorEmail===email);const verified=rows.reduce((n,r)=>n+r.amount,0);const pending=rows.filter(r=>r.status!=='Verified').reduce((n,r)=>n+r.estimate,0);const withdrawn=readFinance(email).withdrawals.reduce((n,r)=>n+r.amount,0);return {rows,verified,pending,withdrawn,available:verified-withdrawn};}
