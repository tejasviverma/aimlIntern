import AuthLayout from "../components/AuthLayout";
import Input from "../components/Input";

export default function SignupWriter() {
  return (
    <AuthLayout>
      <h2 className="text-2xl font-semibold mb-6">
        Create an Account
      </h2>

      <div className="space-y-4">
        <Input label="Email" placeholder="Enter your email" />
        <Input label="Password" type="password" />
        <Input label="Confirm Password" type="password" />

        <button className="w-full bg-black text-white py-2 rounded mt-4">
          Continue
        </button>

        <p className="text-sm text-center text-gray-500 mt-4">
          Already have an account?{" "}
          <span className="text-black cursor-pointer">Login</span>
        </p>
      </div>
    </AuthLayout>
  );
}

