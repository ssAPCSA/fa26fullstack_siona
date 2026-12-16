import AuthStatus from "./components/AuthStatus";

export default function Home() {
  return (
    <div>
      <h1>Welcome to Auth Vitamin!</h1>
      <p>Learn about Next.js and Supabase authentication.</p>

      <AuthStatus />
    </div>
  );
}