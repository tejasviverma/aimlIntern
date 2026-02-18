import AuthLayout from "../components/AuthLayout";
import Input from "../components/Input";

export default function SignupDetails() {
  return (
    <AuthLayout>
      <h2 className="text-2xl font-semibold mb-6">
        Add Details
      </h2>

      <div className="space-y-4">
        <Input label="Full Name" placeholder="John Doe" />
        <Input label="Username" placeholder="@johndoe" />
        <Input label="Bio" placeholder="Short bio" />

        <button className="w-full bg-black text-white py-2 rounded mt-4">
          Finish Signup
        </button>
      </div>
    </AuthLayout>
  );
}
