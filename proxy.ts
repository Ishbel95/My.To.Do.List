import NextAuth from "next-auth";
import { authConfig } from "./app/auth/config/authConfig";

export { auth as proxy } from "./app/auth/auth";
export default NextAuth(authConfig).auth;
export const config = { matcher: ["/dashboard/:path*", "/auth/:path*"] };
