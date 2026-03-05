"use server";
import { signIn } from "../auth/auth";
import { AuthError } from "next-auth";
import { NextRequest, NextResponse } from "next/server";
import { sql } from "@/app/data/neonDb";
import { UserAccount } from "@/app/lib/definitions";

export async function getAccountData(email: string) {
  try {
    // const currentPage = 1;
    // const ITEMS_PER_PAGE = 3;
    // const offset = (currentPage - 1) * ITEMS_PER_PAGE;

    const result = await sql`
        SELECT jsonb_build_object(
            'id', a."id",
            'email', a."email",
            'password', a."password",
            'toDoLists', (
            SELECT jsonb_agg(
                to_jsonb(t) || jsonb_build_object(
                'listItems', (
                    SELECT jsonb_agg(to_jsonb(li))
                    FROM "ListItem" li
                    WHERE li."listId" = t."id"
                )
                )
            )
            FROM "ToDoList" t
            WHERE t."accountRef" = a."accountRef"
            )
        ) AS account
        FROM "Account" a
        WHERE a."email" = ${email};
        `;
    const account = result;
    return account[0] as UserAccount;
  } catch (error) {
    console.error("Failed to fetch user:", error);
    throw new Error("Failed to fetch user.");
  }
}

export async function authenticate(
  prevState: string | undefined,
  formData: FormData,
) {
  try {
    await signIn("credentials", formData);
  } catch (error) {
    if (error instanceof AuthError) {
      switch (error.type) {
        case "CredentialsSignin":
          return "Invalid credentials";
        default:
          return "Something went wrong";
      }
    }
    throw error;
  }
}
