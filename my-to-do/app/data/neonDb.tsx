import { neon } from "@neondatabase/serverless";
export const sql = neon(
  `postgresql://neondb_owner:npg_RQJfd3OcKz7I@ep-billowing-fog-aepfxn8z-pooler.c-2.us-east-2.aws.neon.tech/neondb?sslmode=require&channel_binding=require`,
);

export function generateNeonDbRequest(accountRef: string) {
  return {
    addList(listTitle?: string) {
      return sql`
        INSERT INTO "ToDoList" ("id", "accountRef", "listTitle")
        VALUES (gen_random_uuid(), ${accountRef}, ${listTitle})
        RETURNING *;
        `;
    },
    addListAndItems(listTitle: string, listItems: string) {
      return sql`
    WITH new_list AS (
      INSERT INTO "ToDoList" ("id", "accountRef", "listTitle")
      VALUES (gen_random_uuid(), ${accountRef}, ${listTitle})
      RETURNING "id"
    ),
    insert_items AS (
      INSERT INTO "ListItem" ("id", "listId", "item", "completeBy", "completed")
      SELECT gen_random_uuid(), new_list.id, item, completeBy, completed
      FROM new_list,
           jsonb_to_recordset(${JSON.stringify(listItems)}::jsonb)
             AS x(item TEXT, completeBy TIMESTAMP, completed BOOLEAN)
      RETURNING *
    )
    SELECT new_list.id AS "listId"
    FROM new_list;
  `;
    },
    addListItems(
      listId?: string,
      item?: string,
      completeBy?: string,
      completed?: string,
    ) {
      return sql`
        INSERT INTO "ListItem" ("id", "listId", "item", "completeBy", "completed")
        VALUES (gen_random_uuid(), ${listId}, ${item}, ${completeBy}, ${completed})
        RETURNING *;
        `;
    },
    deleteList(listId: string) {
      return sql`
    DELETE FROM "ToDoList"
    WHERE "id" = ${listId}
    RETURNING *;
  `;
    },
    deleteListItems(listItemId: string) {
      return sql`
    DELETE FROM "ListItem"
    WHERE "id" = ${listItemId}
    RETURNING *;
  `;
    },
  };
}
