import LoginForm from "@/components/LoginForm";

export default function LoginPage() {
  return (
    <main
      className="min-h-screen flex items-center justify-center px-4 py-12 relative overflow-hidden"
      style={{
        background:
          "radial-gradient(ellipse 80% 80% at 50% -20%, rgba(108,99,255,0.25) 0%, transparent 60%), radial-gradient(ellipse 60% 60% at 80% 100%, rgba(167,139,250,0.15) 0%, transparent 60%), #0f0f1a",
      }}
    >
      {/* Decorative blobs */}
      <div
        className="absolute top-0 left-0 w-96 h-96 opacity-20 blur-3xl pointer-events-none"
        style={{ background: "radial-gradient(circle, #6c63ff, transparent 70%)" }}
      />
      <div
        className="absolute bottom-0 right-0 w-96 h-96 opacity-15 blur-3xl pointer-events-none"
        style={{ background: "radial-gradient(circle, #a78bfa, transparent 70%)" }}
      />

      <LoginForm />
    </main>
  );
}
