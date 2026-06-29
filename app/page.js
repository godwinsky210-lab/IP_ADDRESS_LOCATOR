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

      <div className="welcome-card">
        <h2>Welcome to IP Address Locator Global</h2>
        <p>
          IP-address-locator_global is a comprehensive web platform designed to provide fast, accurate, and reliable IP address intelligence. Whether you&apos;re a network administrator, cybersecurity enthusiast, software developer, student, or simply curious about an IP address, our platform makes it easy to access detailed information within seconds.
        </p>
        <p>
          With every search, users can discover valuable information including country, city, region, timezone, postal code, Internet Service Provider (ISP), Autonomous System Number (ASN), organization, and network details. These insights are useful for network diagnostics, cybersecurity investigations, fraud detection, website analytics, and educational purposes.
        </p>
        <p>
          The platform is designed with a clean and intuitive interface to provide a seamless user experience. Registered users can securely manage their accounts, while Premium members gain access to enhanced tools and exclusive features for deeper IP analysis.
        </p>
        <p>
          Our mission is to provide a secure, reliable, and user-friendly platform that delivers meaningful IP intelligence to users around the world.
        </p>
      </div>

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
