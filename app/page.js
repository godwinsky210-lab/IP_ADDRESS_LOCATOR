import Link from "next/link";
import { Greeting } from "@/components/greeting";
import WeatherDashboard from "@/components/weather-dashboard";
import { getUser, signOut } from "@/services/auth";
import { initializePayment } from "@/services/payments";

export default async function Home() {
  const user = await getUser();

  if (!user) {
    return (
      <main className="flex flex-col items-center justify-center min-h-screen p-4">
        <p className="text-lg" style={{ color: "#94a3b8" }}>Please sign in to continue.</p>
      </main>
    );
  }

  const { name, email, paid } = user;

  return (
    <main className="home-page">
      <h1 className="home-greeting"><Greeting name={name} /></h1>
      <p className="home-email">Logged in as {email}</p>
      <div className="home-actions">
        <form action={signOut}>
          <button type="submit" className="btn-outline">Sign out</button>
        </form>
        {paid ? (
          <Link href="/payments" className="btn-premium">Premium Services</Link>
        ) : (
          <form action={initializePayment}>
            <button type="submit" className="btn-premium">Get Premium</button>
          </form>
        )}
      </div>
      <div className="weather-card">
        <WeatherDashboard />
      </div>
    </main>
  );
}
