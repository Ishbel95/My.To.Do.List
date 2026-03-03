"use server";
import { nullable, z } from "zod";
import { revalidatePath } from "next/cache";
import { generateNeonDbRequest } from "../data/neonDb";
const data = generateNeonDbRequest("MYTODO-100001");

const FormSchema = z.object({
  listTitle: z.string().optional(),
  item: z.string().optional(),
  listId: z.string().optional(),
  completeBy: z
    .string()
    .optional()
    .transform((date) => (date ? new Date(date) : null)),
  completed: z
    .string()
    .optional()
    .transform((bool) => bool === "on"),
});

export async function addList(formData: FormData) {
  const { listTitle } = FormSchema.parse({
    listTitle: formData.get("add"),
  });
  try {
    await data.addList(listTitle);
  } catch (error) {
    console.error(error);
    return {
      message: "Unable to update your to do lists at the moment",
    };
  }
  revalidatePath("/dashboard/your-lists");
}
export async function addListItems(formData: FormData) {
  const { listId, item, completeBy, completed } = FormSchema.parse({
    listId: formData.get("listId"),
    item: formData.get("item"),
    completeBy: formData.get("completedBy"),
    completed: formData.get("completed"),
  });

  try {
    await data.addListItems(listId, item, completeBy?.toISOString(), completed);
  } catch (error) {
    console.error(error);
    return {
      message: "Unable to update your to do lists at the moment",
    };
  }
  revalidatePath("/dashboard/your-lists");
}
export async function deleteList(listId: string) {
  try {
    await data.deleteList(listId);
  } catch (error) {
    console.error(error);
    return {
      message: "Unable to update your to do lists at the moment",
    };
  }
  revalidatePath("/dashboard/your-lists");
}
export async function deleteListItems(listItemId: string) {
  try {
    await data.deleteListItems(listItemId);
  } catch (error) {
    console.error(error);
    return {
      message: "Unable to update your to do lists at the moment",
    };
  }
  revalidatePath("/dashboard/your-lists");
}
