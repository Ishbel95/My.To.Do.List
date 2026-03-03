import { NextRequest, NextResponse } from "next/server";
import { sql } from "@/app/data/neonDb";

export async function GET(request: NextRequest) {
  try {
    //change this to use the auth cache??
    const accountRef = request.headers.get("accountref");

    if (!accountRef) {
      return NextResponse.json(
        { error: "Missing accountRef header" },
        { status: 400 },
      );
    }

    const currentPage = 1;
    const ITEMS_PER_PAGE = 3;
    const offset = (currentPage - 1) * ITEMS_PER_PAGE;

    const result = await sql`
      SELECT jsonb_build_object(
        'id', a."id",
        'username', a."username",
        'accountRef', a."accountRef",
        'todoLists', (
          SELECT jsonb_agg(
            jsonb_build_object(
              'id', t."id",
              'accountRef', t."accountRef",
              'listTitle', t."listTitle",
              'listItems', (
                SELECT jsonb_agg(
                  jsonb_build_object(
                    'id', li."id",
                    'item', li."item",
                    'completeBy', li."completeBy",
                    'completed', li."completed"
                  )
                )
                FROM "ListItem" li
                WHERE li."listId" = t."id"
              )
            )
          )
          FROM "ToDoList" t
          WHERE t."accountRef" = a."accountRef"
          LIMIT ${ITEMS_PER_PAGE} OFFSET ${offset}
        )
      ) AS account
      FROM "Account" a
      WHERE a."accountRef" = ${accountRef};
    `;

    const account = result;

    return NextResponse.json({ account });
  } catch (error) {
    console.error("Route handler error:", error);

    return NextResponse.json(
      { error: "Internal server error", details: String(error) },
      { status: 500 },
    );
  }
}
