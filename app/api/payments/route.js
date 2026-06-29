import { NextResponse } from "next/server";
import { createAdminClient } from "@/server/appwrite";
import { appwriteConfig } from "@/config/appwrite";
import { Query } from "node-appwrite";

export async function GET(request) {
  try {
    const { searchParams } = request.nextUrl;
    const reference = searchParams.get("reference");

    if (!reference) {
      return NextResponse.redirect(
        new URL("/payments?error=missing_reference", request.url)
      );
    }

    const verifyResponse = await fetch(
      `https://api.paystack.co/transaction/verify/${reference}`,
      {
        headers: {
          Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}`,
        },
      }
    );

    const result = await verifyResponse.json();

    if (!result.status || result.data.status !== "success") {
      return NextResponse.redirect(
        new URL("/payments?error=verification_failed", request.url)
      );
    }

    const email = result.data.metadata?.userEmail;

    if (!email) {
      return NextResponse.redirect(
        new URL("/payments?error=missing_email", request.url)
      );
    }

    const { tables, users } = await createAdminClient();

    const { rows } = await tables.listRows({
      databaseId: appwriteConfig.databaseId,
      tableId: appwriteConfig.usersTableId,
      queries: [Query.equal("email", [email])],
    });

    if (rows.length === 0) {
      return NextResponse.redirect(
        new URL("/payments?error=user_not_found", request.url)
      );
    }

    await tables.updateRow({
      databaseId: appwriteConfig.databaseId,
      tableId: appwriteConfig.usersTableId,
      rowId: rows[0].$id,
      data: { paid: true },
    });

    const authUsers = await users.list([Query.equal("email", [email])]);
    const redirectUrl = new URL("/payments?success=true", request.url);
    const response = NextResponse.redirect(redirectUrl);
    if (authUsers.users.length > 0) {
      const session = await users.createSession(authUsers.users[0].$id);
      response.cookies.set("aura-session", session.secret, {
        path: "/",
        httpOnly: true,
        sameSite: "lax",
        secure: process.env.NODE_ENV === "production",
      });
    }
    return response;
  } catch (error) {
    console.error("Paystack callback error:", error);
    return NextResponse.redirect(
      new URL("/payments?error=server_error", request.url)
    );
  }
}
