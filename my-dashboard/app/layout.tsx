import "./globals.css";
import Link from 'next/link';
import { LayoutDashboard, LogIn, UserPlus } from 'lucide-react';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-[#F8FAFC] antialiased">
       
        <nav className="h-16 bg-white/80 backdrop-blur-md border-b border-slate-200 px-6 md:px-12 flex items-center justify-between sticky top-0 z-50 shadow-sm">
      
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-9 h-9 bg-gradient-to-tr from-blue-600 to-blue-400 rounded-xl flex items-center justify-center shadow-lg shadow-blue-200 group-hover:scale-105 transition-transform">
              <LayoutDashboard className="text-white" size={20} />
            </div>
            <span className="font-black text-xl tracking-tight text-slate-800">
              Sky<span className="text-blue-600">Dash</span>
            </span>
          </Link>
          
         
          <div className="flex items-center gap-3 md:gap-6">
            <Link href="/signup" className="flex items-center gap-2 text-sm font-bold text-slate-600 hover:text-blue-600 transition-all">
              <UserPlus size={18} />
              <span className="hidden sm:inline">Join Free</span>
            </Link>
            <Link href="/login" className="flex items-center gap-2 bg-slate-900 text-white px-5 py-2.5 rounded-2xl text-sm font-bold hover:bg-blue-600 hover:shadow-xl hover:shadow-blue-100 transition-all active:scale-95">
              <LogIn size={18} />
              <span>Sign In</span>
            </Link>
          </div>
        </nav>

        {children}
      </body>
    </html>
  );
}