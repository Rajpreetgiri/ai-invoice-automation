import {test} from 'node:test';import assert from 'node:assert/strict';import {validateInvoice,canTransition,summarize,type Invoice} from '../lib/invoices';
const invoice:Invoice={id:'1',vendor:'Example',number:'INV-1',amountCents:10000,dueDate:'2027-01-01',status:'pending'};
test('validates amount and date',()=>{assert.equal(validateInvoice(invoice),null);assert.ok(validateInvoice({...invoice,amountCents:-1}));assert.ok(validateInvoice({...invoice,dueDate:'2027-02-30'}))});
test('enforces approval transitions',()=>{assert.equal(canTransition('pending','approved'),true);assert.equal(canTransition('pending','paid'),false)});
test('summarizes integer cents',()=>assert.deepEqual(summarize([invoice]),{total:10000,pending:1,paid:0}));
