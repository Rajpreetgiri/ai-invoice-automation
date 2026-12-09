import {SignJWT,jwtVerify} from 'jose';
import {cookies} from 'next/headers';
const cookie='invoiceflow_session';
function key(){const s=process.env.SESSION_SECRET;if(!s||s.length<32)throw Error('Session secret not configured');return new TextEncoder().encode(s)}
export async function signIn(id:string){const token=await new SignJWT({}).setProtectedHeader({alg:'HS256'}).setSubject(id).setIssuer('invoiceflow').setAudience('invoiceflow-web').setIssuedAt().setExpirationTime('1d').sign(key());(await cookies()).set(cookie,token,{httpOnly:true,sameSite:'lax',secure:process.env.NODE_ENV==='production',path:'/',maxAge:86400})}
export async function session(){try{const token=(await cookies()).get(cookie)?.value;if(!token)return null;return (await jwtVerify(token,key(),{algorithms:['HS256'],issuer:'invoiceflow',audience:'invoiceflow-web'})).payload.sub||null}catch{return null}}
export async function signOut(){(await cookies()).delete(cookie)}
export function sameOrigin(req:Request){const origin=req.headers.get('origin');return !!origin&&origin===new URL(req.url).origin}
