import type { NextAuthConfig } from "next-auth";
import { CredentialsConfig } from "next-auth/providers";
export const authConfig: NextAuthConfig = {
  pages: { signIn: "/auth/signin", signOut: "/auth/signout" },
  providers: [],
  secret: process.env.NEXT_PRIVATE_AUTH_SECRET,
  callbacks: {
    authorized({ auth, request: { nextUrl } }) {
      const isLoggedIn = !!auth?.user;
      const isOnDashboard = nextUrl.pathname.startsWith("/dashboard");
      if (isOnDashboard) {
        if (!isLoggedIn) {
          return Response.redirect(new URL("/auth/signin", nextUrl));
        } else return true;
      } else if (isLoggedIn) {
        return Response.redirect(new URL("/dashboard", nextUrl));
      }
      return true;
    },
  },
};
