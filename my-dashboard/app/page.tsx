import { CreditCard, Users, Activity } from "lucide-react";

export default function Home() {
  const stats = [
    { label: "Total Users", value: "1,250", icon: <Users className="text-blue-500" /> },
    { label: "Revenue", value: "$45,200", icon: <CreditCard className="text-green-500" /> },
    { label: "Active Sessions", value: "320", icon: <Activity className="text-orange-500" /> },
  ];

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Welcome Back, Khusahlii! 👋</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((item, index) => (
          <div key={index} className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <div className="flex justify-between items-center mb-4">
              <span className="text-slate-500 font-medium">{item.label}</span>
              {item.icon}
            </div>
            <p className="text-3xl font-bold">{item.value}</p>
          </div>
        ))}
      </div>

      <div className="mt-10 bg-white p-6 rounded-xl border border-slate-200">
        <h3 className="font-bold mb-4">Recent Activity</h3>
        <p className="text-slate-500">No recent activity to show.</p>
      </div>
    </div>
  );
}