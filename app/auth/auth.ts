import { authConfig } from "@/app/auth/config/authConfig";
import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { email, z } from "zod";
import { getAccountData } from "../actions/authActions";

//add github and gmmle auth providers later
export const { handlers, auth, signIn, signOut } = NextAuth({
  ...authConfig,
  providers: [
    Credentials({
      async authorize(credentials) {
        const parsedCredentials = z
          .object({
            username: z.string().min(5),
            email: z.email(),
            password: z.string().min(8),
          })
          .safeParse(credentials);

        if (parsedCredentials.success) {
          const { email, password } = parsedCredentials.data;
          const account = await getAccountData(email);
          if (!account) return null;
          const passwordsMatch = account.password === password;
          if (passwordsMatch) {
            return account;
          }
          console.log("Invalid password for email:", email);
          return null;
        }
        return null;
      },
    }),
  ],
});
