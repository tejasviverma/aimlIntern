export default function AuthLayout({ children }) {
  return (
    <div className="min-h-screen grid grid-cols-1 md:grid-cols-2">
      
      {/* LEFT PANEL */}
      <div className="hidden md:flex flex-col justify-between bg-black text-white p-10">
        {/* Logo */}
        <div>
          <h1 className="text-xl font-semibold">Stick&Dot</h1>
        </div>

        {/* Center content */}
        <div>
          <h2 className="text-3xl font-bold leading-snug mb-6">
            Humane than AI,<br />
            faster than human
          </h2>

          <div className="space-y-3">
            <button className="w-full border border-white/30 py-2 rounded">
              Writer
            </button>
            <button className="w-full border border-white/30 py-2 rounded">
              Reader
            </button>
          </div>
        </div>

        {/* Footer */}
        <p className="text-sm text-white/60">© Stick&Dot</p>
      </div>

      {/* RIGHT PANEL */}
      <div className="flex items-center justify-center bg-white px-6">
        <div className="w-full max-w-md">
          {children}
        </div>
      </div>

    </div>
  );
}
