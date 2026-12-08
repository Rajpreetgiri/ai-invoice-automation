import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title: 'InvoiceFlow AI | Invoice workspace', description: 'Invoice management portfolio demo' };
export default function Layout({children}:{children:React.ReactNode}) {return <html lang="en"><body>{children}</body></html>}