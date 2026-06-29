import { redirect } from "next/navigation";
import IPLookup from "@/components/iplookup";
import { getUser } from "@/services/auth";

export const dynamic = "force-dynamic";

export default async function PaymentsPage({ searchParams: searchParamsPromise }) {
  const searchParams = await searchParamsPromise;
  const user = await getUser();

  if (!user) {
    redirect("/sign-in");
  }

  if (!user.paid && searchParams?.success !== "true") {
    redirect("/");
  }

  return (
    <div id="services">
      <h2>
        <svg className="inline w-4 h-4 mr-1.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
          <circle cx="12" cy="10" r="3"/>
        </svg>
        Find Any IP Address Instantly
      </h2>
      <h1>Welcome to Premium Dear, {user.name}!</h1>

      <ul>
        <li>
          <svg className="inline w-5 h-5 mr-2" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7z"/>
            <circle cx="12" cy="9" r="2.5"/>
          </svg>
          AI insights
        </li>
        <li>
          <svg className="inline w-5 h-5 mr-2" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
          </svg>
          Priority support
        </li>
        <li>
          <svg className="inline w-5 h-5 mr-2" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10"/>
            <line x1="2" y1="12" x2="22" y2="12"/>
            <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
          </svg>
          IP ADDRESS LOCATOR
        </li>
      </ul>

      <div>
        <IPLookup />
      </div>
    </div>
  );
}