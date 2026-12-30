import { Eye, EyeClosed } from "lucide-react";
import { useState } from "react";
import { resetPassword_api } from "../../service/auth";
import { useNavigate } from "react-router";

function ResetPasswordPage() {
  const [password, setPassword] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [toast,setToast]=useState('')
  const [error, setError] = useState("");
const navigate=useNavigate()
  const handleChange = (e) => {
   
    setPassword({ ...password, [e.target.name]: e.target.value });
  };
  const handleSubmit = async (e) => {
    e.preventDefault()
     if (password.password !== password.confirmPassword) {
      setError("Password is not matched");
      return
    }
     else if (password.password.length<8 && password.confirmPassword.length <8) {
      setError("Password length must be 8 character");
      return
    }
    setError('')
 const res=   await resetPassword_api(password.password,sessionStorage.getItem("otpEmail"))
 setToast(res.message)
 if(res.status){
  sessionStorage.removeItem("otpEmail");
  navigate('/login')
}
  };
  return (
    <div className="w-screen h-screen flex justify-center items-center ">
       {toast && (
        <div
          role="status"
          className="absolute right-4 top-4 z-50 rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-sm font-medium text-white shadow-xl"
        >
          {toast}
        </div>
      )}
      <div className="w-[35%] h-[45%] shadow-lg rounded-xl  p-10">
        <h2 className="mb-4 text-black font-monospace text-lg font-bold">
          Reset Your Password
        </h2>
        <div className="mt-2">
          <label
            htmlFor="new-password"
            className="mb-1.5 block text-sm font-medium text-slate-700"
          >
            New Password
          </label>
          <div className="w-full flex justify-between pl-1  h-full border rounded-lg p-1 text text-sm placeholder:text-slate-400 border-slate-300 outline-none focus-within:border-slate-900 focus-within:ring-2 focus-within:ring-slate-900">
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              value={password.password}
              onChange={handleChange}
              placeholder="new Password"
              className="bg-transparent outline-none w-full"
            />
            <button
              className="bg-sky-50 p-1 rounded-lg"
              onClick={() => setShowPassword((pre) => !pre)}
            >
              {!showPassword ? <Eye size={20} /> : <EyeClosed size={20} />}
            </button>
          </div>
        </div>
        <div className="mt-2">
          <label
            htmlFor="confirmPassword"
            className="mb-1.5 block text-sm font-medium text-slate-700"
          >
            Confirm Password
          </label>
          <div className="w-full flex justify-between pl-1  h-full border rounded-lg p-1 text text-sm placeholder:text-slate-400 border-slate-300 outline-none focus-within:border-slate-900 focus-within:ring-2 focus-within:ring-slate-900">
            <input
              type={showPassword ? "text" : "password"}
              name="confirmPassword"
              value={password.confirmPassword}
              onChange={handleChange}
              placeholder="Confirm Password"
              className="bg-transparent outline-none w-full"
            />
            <button
              className="bg-sky-50 p-1 rounded-lg"
              onClick={() => setShowPassword((pre) => !pre)}
            >
              {!showPassword ? <Eye size={20} /> : <EyeClosed size={20} />}
            </button>
          </div>
          {<p className="text-[14px] text-red-600 transition">{error}</p>}
        </div>
        <div className="flex justify-center items-center">
          <button
            onClick={handleSubmit}
            className="w-[90%] cursor-pointer mt-6 h-10 rounded-xl bg-slate-900 font-semibold text-[20px] text-white "
          >
            {" "}
            Reset
          </button>
        </div>{" "}
      </div>
    </div>
  );
}

export default ResetPasswordPage;
