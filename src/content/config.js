import { defineCollection, z } from "astro:content";

const postCollection = defineCollection({
	type: "content",
	schema: z.object({
		title: z.string(),
		description: z.string(),
		dateFormatted: z.string(),
		category: z.string().optional(),
		difficulty: z.enum(["初级", "中级", "高级"]).optional(),
	}),
});

export const collections = {
	post: postCollection,
};
