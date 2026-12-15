import { useNavigate } from "react-router";
import { ShieldCheck, Zap, LockKeyhole } from "lucide-react";

export default function AuthLayout({ children, type }) {

  let navigate = useNavigate();
  return (
    <div className="min-h-screen flex bg-white">

      {/* Left Section */}
      <div className="hidden lg:flex lg:w-1/2 bg-[#101936] relative overflow-hidden flex-col justify-between p-12 text-white">

        <div className="absolute w-96 h-96 bg-indigo-600/30 rounded-full blur-[100px] -top-20 -left-20" />
        <div className="absolute w-96 h-96 bg-blue-500/20 rounded-full blur-[100px] bottom-0 right-0" />

        <div className="relative z-10">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 bg-indigo-500 rounded-xl flex items-center justify-center">
              <Zap size={24} />
            </div>
            <span className="text-2xl font-bold tracking-tight">
              AuthFlow
            </span>
          </div>
        </div>

        <div className="relative z-10 max-w-lg">
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/10 rounded-full px-4 py-2 text-sm mb-8">
            <ShieldCheck size={16} className="text-indigo-400" />
            Secure authentication experience
          </div>

          <h1 className="text-5xl font-bold leading-tight mb-6">
            {type === "login"
              ? "Welcome back to your workspace."
              : "Start your journey with us today."}
          </h1>

          <p className="text-slate-300 text-lg leading-relaxed">
            A simple, secure and seamless experience
            designed to help you get more done.
          </p>

          <div className="flex gap-4 mt-12">
            <div className="w-12 h-1 bg-indigo-500 rounded-full" />
            <div className="w-12 h-1 bg-white/20 rounded-full" />
            <div className="w-12 h-1 bg-white/20 rounded-full" />
          </div>
        </div>

        <div className="relative z-10 flex justify-between text-sm text-slate-400">
          <span>© 2026 AuthFlow</span>
          <span>Privacy · Terms</span>
        </div>
      </div>

      {/* Right Section */}
      <div className="w-full lg:w-1/2 flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-md">

          <div className="lg:hidden flex items-center justify-center gap-2 mb-10">
            <Zap className="text-indigo-600" size={28} />
            <span className="text-2xl font-bold text-slate-900">
              AuthFlow
            </span>
          </div>

          {children}

          <div className="mt-10 text-center text-sm text-slate-400">
            <LockKeyhole size={14} className="inline mr-2" />
            Your information is protected and encrypted.
          </div>

        </div>
      </div>
    </div>
  );
}