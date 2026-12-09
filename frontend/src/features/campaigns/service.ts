export type Status='Draft'|'Active'|'Paused'|'Completed';
export type Application={id:string;name:string;creatorEmail?:string;status:'Pending'|'Accepted'|'Rejected'};
export type Campaign={id:string;title:string;objective:string;platform:string;brief:string;eligibility:string;metric:string;rate:number;budget:number;status:Status;applications:Application[]};
export type BrandData={campaigns:Campaign[];profile:Record<string,string>;funds:number};
export const blank:Campaign={id:'',title:'',objective:'Awareness',platform:'Instagram',brief:'',eligibility:'',metric:'Eligible views',rate:1,budget:1000,status:'Draft',applications:[]};
const key=(email:string)=>`creatorhub.demo.brand.v1.${email}`;
export const brandService={read(email:string):BrandData{const raw=localStorage.getItem(key(email));if(raw)return JSON.parse(raw) as BrandData;return {funds:50000,profile:{},campaigns:email==='brand@example.test'?[{...blank,id:'sample-1',title:'Summer launch',brief:'Introduce the new collection.',eligibility:'Public creator profile',budget:10000,status:'Active',applications:[{id:'a1',name:'Demo creator',status:'Pending'}]}]:[]};},save(email:string,data:BrandData){localStorage.setItem(key(email),JSON.stringify(data));}};
export const reserved=(data:BrandData)=>data.campaigns.filter(c=>c.status==='Active'||c.status==='Paused').reduce((n,c)=>n+c.budget,0);
export const money=(n:number)=>new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:2}).format(n);
