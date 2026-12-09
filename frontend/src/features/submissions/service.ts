import {creatorService} from '@/features/creator/service';
export type Submission={id:string;brandEmail:string;creatorEmail:string;campaignId:string;title:string;url:string;evidence:string;status:'Pending'|'Approved'|'Rejected'|'Revision requested';note:string;views:number;engagements:number;eligible:number;verification:'Pending'|'Verified'|'Flagged';created:string};
const key='creatorhub.demo.submissions.v1';
export const submissionService={read():Submission[]{return JSON.parse(localStorage.getItem(key)||'[]') as Submission[];},save(rows:Submission[]){localStorage.setItem(key,JSON.stringify(rows));},eligible(email:string){return creatorService.opportunities().filter(o=>o.campaign.status==='Active'&&o.campaign.applications.some(a=>a.creatorEmail===email&&a.status==='Accepted'));}};
