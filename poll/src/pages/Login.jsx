import { useState, useContext } from "react";
import { useNavigate } from "react-router";
import { Eye, EyeOff, Mail, Lock } from "lucide-react";
import AuthLayout from "../components/AuthLayout";
import { MyStore } from "../context/AuthContext";

export default function Login() {

  let navigate = useNavigate();

  const {registeredUser,loggedInUser,setLoggedInUser} = useContext(MyStore);
  const [showPassword, setShowPassword] = useState(false);
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.email || !form.password) {
      alert("Please fill all fields");
      return;
    }
    
    let newUser = {
       id:Date.now(),
       email:form.email,
       password:form.password
    }
   
    const user = registeredUser.find((val) => val.email === newUser.email);

    if(!user){
      alert("User not found, Create Account");
      navigate("/register");
      return;
    }

    console.log(user);
    console.log(newUser);

    if(user.password !== newUser.password){
      alert("Incorrect Password");
      return;
    }
    
    let findExistingLoggedIn = loggedInUser.find((val) => val.email === newUser.email);
    if(!findExistingLoggedIn){
       let loginUser = [...loggedInUser];
       loginUser.push(newUser);
       localStorage.setItem("loginUsers",JSON.stringify(loginUser));
       setLoggedInUser(loginUser);
    }
    alert("Login Sucessfully");
    navigate("/home");
  };

  return (
     
     <AuthLayout type="login">
        <div className="mb-8">
        <p className="text-indigo-600 font-semibold text-sm mb-3">
          WELCOME BACK
        </p>

        <h2 className="text-3xl font-bold text-slate-900 mb-3">
          Sign in to your account
        </h2>

        <p className="text-slate-500">
          Enter your credentials to access your account.
        </p>
       </div>

       <form onSubmit={handleSubmit} className="space-y-5">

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
              className="w-full pl-12 pr-4 py-3.5 border border-slate-200 rounded-xl outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition"
            />
          </div>
         </div>

         {/* Password */}
         <div>
          <div className="flex justify-between mb-2">
            <label className="text-sm font-semibold text-slate-700">
              Password
            </label>

            <button
              type="button"
              className="text-sm text-indigo-600 hover:text-indigo-800 font-medium"
            >
              Forgot password?
            </button>
          </div>

          <div className="relative">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={19} />

            <input
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              value={form.password}
              onChange={(e) =>
                setForm({ ...form, password: e.target.value })
              }
              className="w-full pl-12 pr-12 py-3.5 border border-slate-200 rounded-xl outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition"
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

        {/* Remember */}
        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            id="remember"
            className="w-4 h-4 accent-indigo-600"
          />
          <label htmlFor="remember" className="text-sm text-slate-600">
            Remember me
          </label>
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="w-full py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl shadow-lg shadow-indigo-600/20 transition duration-200"
        >
          Sign In
        </button>

      </form>

      <p className="text-center text-sm text-slate-500 mt-8">
        Don't have an account?{" "}
        <button
          onClick={() => navigate("/register")}
          className="text-indigo-600 font-semibold hover:underline"
        >
          Create account
        </button>
      </p>

    </AuthLayout>
  
  );
}