export default function Profile() {
  return (
    <div className="max-w-2xl mx-auto bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
      <h2 className="text-2xl font-bold mb-6 text-center">User Profile</h2>
      <div className="flex flex-col items-center gap-4 mb-8">
        <div className="w-24 h-24 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 text-3xl font-bold">
          N
        </div>
        <div className="text-center">
          <p className="text-xl font-semibold">Nilesh</p>
          <p className="text-slate-500">Web Developer Student</p>
        </div>
      </div>
      
      <div className="space-y-4">
        <div className="flex justify-between border-b pb-2">
          <span className="text-slate-500">Email</span>
          <span className="font-medium">nilesh@example.com</span>
        </div>
        <div className="flex justify-between border-b pb-2">
          <span className="text-slate-500">Location</span>
          <span className="font-medium">Ahmedabad, India</span>
        </div>
      </div>
    </div>
  );
}