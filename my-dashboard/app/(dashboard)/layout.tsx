import Link from 'next/link';
import { Home, User, BarChart3, Settings, LogOut, Bell } from 'lucide-react';

export default function DashLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-[calc(100vh-4rem)]">
     
      <aside className="w-72 bg-white border-r border-slate-200 p-6 hidden lg:flex flex-col sticky top-16 h-[calc(100vh-4rem)]">
        <div className="space-y-1">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-4 px-4">Workspace</p>
          
          <Link href="/" className="flex items-center gap-3 px-4 py-3 bg-blue-50 text-blue-700 rounded-2xl font-bold text-sm border border-blue-100 transition-all">
            <Home size={18} /> Overview
          </Link>
          
          <Link href="/profile" className="flex items-center gap-3 px-4 py-3 text-slate-500 hover:bg-slate-50 hover:text-slate-900 rounded-2xl text-sm font-medium transition-all group">
            <User size={18} className="group-hover:text-blue-500" /> My Profile
          </Link>
          
          <Link href="#" className="flex items-center gap-3 px-4 py-3 text-slate-500 hover:bg-slate-50 hover:text-slate-900 rounded-2xl text-sm font-medium transition-all group">
            <BarChart3 size={18} className="group-hover:text-blue-500" /> Analytics
          </Link>
        </div>

      
        <div className="mt-auto space-y-2 border-t border-slate-100 pt-6">
          <Link href="#" className="flex items-center gap-3 px-4 py-3 text-slate-500 hover:bg-slate-50 rounded-2xl text-sm font-medium transition-all">
            <Settings size={18} /> Settings
          </Link>
          
          <Link href="/login" className="flex items-center gap-3 px-4 py-3 text-red-500 hover:bg-red-50 rounded-2xl text-sm font-bold transition-all group border border-transparent hover:border-red-100">
            <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center group-hover:bg-red-200 transition-colors">
              <LogOut size={16} />
            </div>
            Logout
          </Link>
        </div>
      </aside>

      <main className="flex-1 bg-[#FDFDFF]">
        <div className="p-6 md:p-10 max-w-7xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
}