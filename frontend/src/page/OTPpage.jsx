import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router";
import { verifyOTP_api } from "../../service/auth";

function OTPpage() {
  const [toast, setToast] = useState("");
  const [error, setError] = useState("");
  const [otp, setOtp] = useState(["", "", "", "", ""]);
  const navigate = useNavigate();
  const location = useLocation();
  const email = location.state?.email || sessionStorage.getItem("otpEmail");

  useEffect(() => {
    if (location.state?.email) {
      sessionStorage.setItem("otpEmail", location.state.email);
    } else if (!email) {
      navigate("/forgot-password", { replace: true });
    }
  }, [email, location.state?.email, navigate]);

  const handleChange = (index, value) => {
    const digit = value.replace(/[^0-9]/g, "").slice(-1);
    setOtp((current) =>
      current.map((item, position) => (position === index ? digit : item)),
    );
    setError("");

    if (digit && index < otp.length - 1) {
      document.getElementById(`otp-${index + 1}`)?.focus();
    }
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    const code = otp.join("");
    if (code.length !== otp.length) {
      setError("Enter the complete verification code");
      return;
    }

    const res = await verifyOTP_api(email, code);
    if (!res.status) {
      setToast(res.message);
      return;
    }
    navigate("/reset-password");
  };

  return (
    <main className="min-h-screen w-full bg-slate-50 px-4 flex items-center justify-center">
      {toast && (
        <div
          role="status"
          className="fixed right-4 top-4 z-50 rounded-lg bg-slate-900 px-4 py-3 text-sm text-white shadow-lg"
        >
          {toast}
        </div>
      )}
      <section className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
        <div className="mb-7">
          <h1 className="text-2xl font-semibold text-slate-900">OTP</h1>
          <p className="mt-2 text-sm text-slate-500">
            Enter your verification code
          </p>
        </div>

        <form className="space-y-5" onSubmit={handleSubmit}>
          <div>
            <div className="flex">
              {otp.map((digit, index) => (
                <input
                  key={index}
                  id={`otp-${index}`}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  value={digit}
                  onChange={(event) => handleChange(index, event.target.value)}
                  aria-label={`OTP digit ${index + 1}`}
                  className="w-10 rounded-lg border border-slate-300 mr-6 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-slate-500 focus:ring-2 focus:ring-slate-200"
                />
              ))}
            </div>
            {error && <p className="mt-3 text-red-600 text-sm">{error}</p>}
          </div>

          <button
            type="submit"
            className="w-full rounded-lg cursor-pointer bg-slate-900 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2"
          >
            Send OTP
          </button>
        </form>
      </section>
    </main>
  );
}

export default OTPpage;
