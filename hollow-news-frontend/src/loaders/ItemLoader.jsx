import { get_item_by_id, get_item_id_by_slug, get_item_reviews } from "../api";



export async function itemLoader({ params }) {
    const { slug, id } = params;

    if (id) {
        const item = await get_item_by_id(id);
        const reviews = await get_item_reviews(id);
        return { item, reviews };
    }

    if (slug) {
        const item_id = await get_item_id_by_slug(slug);

        const item = await get_item_by_id(item_id.id);
        const reviews = await get_item_reviews(item_id.id);
        return { item, reviews };
    }

    throw new Response("Not Found", { status: 404 });
}