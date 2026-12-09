import {brandService,type Campaign} from '@/features/campaigns/service';
import type {User} from '@/features/auth/types';
export type Opportunity={brandEmail:string;brandName:string;campaign:Campaign};
export type Social={id:string;platform:string;url:string};
export type Portfolio={id:string;title:string;url:string};
export type CreatorData={profile:Record<string,string>;socials:Social[];portfolio:Portfolio[]};
const prefix='creatorhub.demo.brand.v1.';
const key=(email:string)=>`creatorhub.demo.creator.v1.${email}`;
export const creatorService={
 read(email:string):CreatorData{return JSON.parse(localStorage.getItem(key(email))||'{"profile":{},"socials":[],"portfolio":[]}') as CreatorData;},
 save(email:string,data:CreatorData){localStorage.setItem(key(email),JSON.stringify(data));},
 opportunities():Opportunity[]{const emails=new Set(['brand@example.test']);for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k?.startsWith(prefix))emails.add(k.slice(prefix.length));}return [...emails].flatMap(brandEmail=>{const data=brandService.read(brandEmail);return data.campaigns.map(campaign=>({brandEmail,brandName:data.profile['Business name']||brandEmail,campaign}));});},
 apply(user:User,op:Opportunity){const data=brandService.read(op.brandEmail);const c=data.campaigns.find(x=>x.id===op.campaign.id);if(!c||c.status!=='Active')throw Error('This campaign is no longer accepting applications.');if(c.applications.some(a=>a.creatorEmail===user.email))throw Error('You have already applied.');brandService.save(op.brandEmail,{...data,campaigns:data.campaigns.map(x=>x.id===c.id?{...x,applications:[...x.applications,{id:crypto.randomUUID(),name:user.name,creatorEmail:user.email,status:'Pending'}]}:x)});}
};
