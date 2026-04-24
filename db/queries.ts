import { db } from './index';
import { products } from './schema';
import { desc, count } from 'drizzle-orm';

export async function getProducts(page: number = 1, pageSize: number = 6) {
  const offset = (page - 1) * pageSize;
  const items = await db.select().from(products).orderBy(desc(products.createdAt)).limit(pageSize).offset(offset);
  const totalResult = await db.select({ count: count() }).from(products);
  const total = totalResult[0]?.count ?? 0;
  const totalPages = Math.ceil(total / pageSize);
  return { items, total, totalPages, currentPage: page };
}