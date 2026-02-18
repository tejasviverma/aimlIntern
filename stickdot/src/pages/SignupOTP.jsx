import AuthLayout from "../components/AuthLayout";
import Input from "../components/Input";

export default function SignupOTP() {
  return (
    <AuthLayout>
      <h2 className="text-2xl font-semibold mb-2">
        Enter OTP
      </h2>

      <p className="text-sm text-gray-500 mb-6">
        We’ve sent a verification code to your email
      </p>

      <Input label="OTP" placeholder="123456" />

      <button className="w-full bg-black text-white py-2 rounded mt-6">
        Verify
      </button>

      <p className="text-sm text-center text-gray-500 mt-4">
        Didn’t receive the code?{" "}
        <span className="text-black cursor-pointer">Resend</span>
      </p>
    </AuthLayout>
  );
}
