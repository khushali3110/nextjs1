export default function DashboardHome() {
  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-3 duration-700">
    
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight italic">Hello, Nilesh!</h1>
          <p className="text-slate-500 font-medium">Monday, 29 April 2026 • Welcome back to your hub.</p>
        </div>
        <div className="flex items-center gap-3">
            <button className="p-3 bg-white border border-slate-200 rounded-2xl text-slate-600 hover:bg-slate-50 transition-all shadow-sm">
                <Bell size={20} />
            </button>
            <div className="w-12 h-12 bg-blue-600 rounded-2xl flex items-center justify-center text-white font-black shadow-lg shadow-blue-200">N</div>
        </div>
      </div>

     
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {[
            { label: "Active Projects", val: "14", color: "bg-blue-600", trend: "+2 this week" },
            { label: "Hours Logged", val: "128h", color: "bg-indigo-600", trend: "On track" },
            { label: "Success Rate", val: "98%", color: "bg-emerald-600", trend: "+5% increase" }
        ].map((item, i) => (
            <div key={i} className="bg-white p-8 rounded-[32px] border border-slate-200/60 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all group">
                <div className={`w-10 h-10 ${item.color} rounded-xl mb-6 shadow-lg shadow-blue-100 flex items-center justify-center text-white font-bold`}>{i+1}</div>
                <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest">{item.label}</p>
                <h2 className="text-4xl font-black text-slate-900 mt-1">{item.val}</h2>
                <p className="text-xs font-bold text-emerald-600 mt-4 px-3 py-1 bg-emerald-50 w-fit rounded-full">{item.trend}</p>
            </div>
        ))}
      </div>

   
      <div className="bg-slate-900 rounded-[40px] p-8 md:p-12 text-white overflow-hidden relative shadow-2xl">
         <div className="relative z-10 max-w-lg">
            <h2 className="text-3xl font-bold mb-4">Start your next big project.</h2>
            <p className="text-slate-400 mb-8 font-medium">Aapne abhi tak 85% tasks complete kar liye hain. Naya goal set karein!</p>
            <button className="bg-blue-600 hover:bg-blue-500 text-white px-8 py-4 rounded-2xl font-black transition-all shadow-xl shadow-blue-500/20">Create New Project +</button>
         </div>
      
         <div className="absolute -top-24 -right-24 w-80 h-80 bg-blue-600/20 rounded-full blur-3xl"></div>
      </div>
    </div>
  );
}