import z from "zod";

export const ProductSchema = z.object({
  title: z.string().min(1, { message: "title is requied" }),

  brand: z.string().min(1, { message: "brand is requied." }),

  price: z.string().min(1, { message: "price is requied." }),
});
