export type Status = 'pending' | 'approved' | 'rejected' | 'paid';
export type Invoice = {id:string;vendor:string;number:string;amountCents:number;dueDate:string;status:Status};
export function validateInvoice(i:Invoice):string|null {
 if(!i.vendor.trim()||!i.number.trim())return 'Vendor and invoice number are required.';
 if(!Number.isSafeInteger(i.amountCents)||i.amountCents<=0)return 'Amount must be positive.';
 if(!/^\d{4}-\d{2}-\d{2}$/.test(i.dueDate)||Number.isNaN(Date.parse(i.dueDate))||new Date(i.dueDate).toISOString().slice(0,10)!==i.dueDate)return 'Enter a valid due date.';
 return null;
}
export function canTransition(from:Status,to:Status):boolean {return ({pending:['approved','rejected'],approved:['paid'],rejected:['pending'],paid:[]} as Record<Status,Status[]>)[from].includes(to)}
export function summarize(invoices:Invoice[]){return {total:invoices.reduce((s,i)=>s+i.amountCents,0),pending:invoices.filter(i=>i.status==='pending').length,paid:invoices.filter(i=>i.status==='paid').reduce((s,i)=>s+i.amountCents,0)}}
