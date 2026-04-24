import { getProducts } from '@/db/queries';
import { ProductGrid } from '@/components/ProductGrid';
import { PaginationControl } from '@/components/PaginationControl';

interface HomeProps {
  searchParams: Promise<{ page?: string }>;
}

export default async function Home({ searchParams }: HomeProps) {
  const { page } = await searchParams;
  const currentPage = Math.max(1, parseInt(page || '1', 10));
  const { items, totalPages, currentPage: pageNum } = await getProducts(currentPage, 6);

  return (
    <main className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Каталог товаров</h1>
      <ProductGrid products={items} />
      <PaginationControl currentPage={pageNum} totalPages={totalPages} />
    </main>
  );
}