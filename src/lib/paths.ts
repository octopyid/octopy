// Static paths shared by the English and Indonesian routes.
import { getCollection } from "astro:content";

export async function workPaths() {
  const work = (await getCollection("work")).sort((a, b) => a.data.order - b.data.order);
  return work.map((entry, index) => ({
    params: { id: entry.id },
    props: { entry, next: work[(index + 1) % work.length] },
  }));
}

export async function productPaths() {
  const products = await getCollection("products");
  return products.map((product) => ({ params: { id: product.id }, props: { product } }));
}
