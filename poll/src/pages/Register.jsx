import { useState, useContext } from "react";
import { useNavigate} from "react-router";
import { Eye, EyeOff, Mail, Lock, User } from "lucide-react";
import AuthLayout from "../components/AuthLayout";
import { MyStore } from "../context/AuthContext";

export default function Register() {
  let navigate = useNavigate();
  
  const {registeredUser,setRegisteredUser} = useContext(MyStore);

  const [form,setForm] = useState({
     name:"",
     email:"",
     password:""
  });
  const [showPassword,setShowPassword] = useState("");
  
  const handleSubmit = (e) => {
      e.preventDefault();
      
      if(!form.name || !form.email || !form.password){
         alert("please fill all feilds");
         return;
      }
      
      const users = [...registeredUser];
      const newUser = {
         id:Date.now(),
         ...form
      };

      users.push(newUser);

      setRegisteredUser(users);
      localStorage.setItem("users",JSON.stringify(users));
      
      alert("Registration Successful!");
      
      navigate("/login");

  }

  return (
     <AuthLayout type="register">
         <div className="mb-7">
        <p className="text-indigo-600 font-semibold text-sm mb-3">
          GET STARTED
        </p>

        <h2 className="text-3xl font-bold text-slate-900 mb-3">
          Create your account
        </h2>

        <p className="text-slate-500">
          Join us today and get started in minutes.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">

        {/* Name */}
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">
            Full Name
          </label>

          <div className="relative">
            <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={19} />

            <input
              type="text"
              placeholder="John Doe"
              value={form.name}
              onChange={(e) =>
                setForm({ ...form, name: e.target.value })
              }
              className="w-full pl-12 pr-4 py-3 border border-slate-200 rounded-xl outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition"
            />
          </div>
        </div>

        {/* Email */}
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">
            Email Address
          </label>

          <div className="relative">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={19} />

            <input
              type="email"
              placeholder="you@example.com"
              value={form.email}
              onChange={(e) =>
                setForm({ ...form, email: e.target.value })
              }
              className="w-full pl-12 pr-4 py-3 border border-slate-200 rounded-xl outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition"
            />
          </div>
        </div>

        {/* Password */}
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">
            Password
          </label>

          <div className="relative">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={19} />

            <input
              type={showPassword ? "text" : "password"}
              placeholder="Minimum 8 characters"
              value={form.password}
              onChange={(e) =>
                setForm({ ...form, password: e.target.value })
              }
              className="w-full pl-12 pr-12 py-3 border border-slate-200 rounded-xl outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition"
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400"
            >
              {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
            </button>
          </div>
        </div>

        {/* Confirm Password */}
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">
            Confirm Password
          </label>

          <div className="relative">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={19} />

            <input
              type={showPassword ? "text" : "password"}
              placeholder="Re-enter your password"
              value={form.confirmPassword}
              onChange={(e) =>
                setForm({ ...form, confirmPassword: e.target.value })
              }
              className="w-full pl-12 pr-4 py-3 border border-slate-200 rounded-xl outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition"
            />
          </div>
        </div>

        {/* Terms */}
        <div className="flex items-start gap-2 py-1">
          <input
            type="checkbox"
            required
            id="terms"
            className="w-4 h-4 mt-1 accent-indigo-600"
          />

          <label htmlFor="terms" className="text-sm text-slate-500">
            I agree to the{" "}
            <span className="text-indigo-600 font-medium">
              Terms of Service
            </span>{" "}
            and{" "}
            <span className="text-indigo-600 font-medium">
              Privacy Policy
            </span>
          </label>
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="w-full py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl shadow-lg shadow-indigo-600/20 transition duration-200"
        >
          Create Account
        </button>

      </form>

      <p className="text-center text-sm text-slate-500 mt-6">
        Already have an account?{" "}
        <button
          onClick={() => navigate("/login")}
          className="text-indigo-600 font-semibold hover:underline"
        >
          Sign in
        </button>
      </p>
     </AuthLayout>
  );
}