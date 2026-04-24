'use client';

import { usePathname, useSearchParams } from 'next/navigation';
import Link from 'next/link';

interface PaginationControlProps {
  currentPage: number;
  totalPages: number;
}

export function PaginationControl({ currentPage, totalPages }: PaginationControlProps) {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const createPageUrl = (page: number) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set('page', page.toString());
    return `${pathname}?${params.toString()}`;
  };

  if (totalPages <= 1) return null;

  let visiblePages: (number | string)[] = [];
  if (totalPages <= 7) {
    visiblePages = Array.from({ length: totalPages }, (_, i) => i + 1);
  } else {
    if (currentPage <= 3) {
      visiblePages = [1, 2, 3, 4, 5, '...', totalPages];
    } else if (currentPage >= totalPages - 2) {
      visiblePages = [1, '...', totalPages - 4, totalPages - 3, totalPages - 2, totalPages - 1, totalPages];
    } else {
      visiblePages = [1, '...', currentPage - 1, currentPage, currentPage + 1, '...', totalPages];
    }
  }

  return (
    <nav className="mt-10 flex justify-center">
      <ul className="flex space-x-1">
        <li>
          <Link
            href={createPageUrl(currentPage - 1)}
            aria-disabled={currentPage === 1}
            className={`px-3 py-1 rounded ${
              currentPage === 1
                ? 'pointer-events-none opacity-50 bg-gray-200'
                : 'bg-gray-200 hover:bg-gray-300'
            }`}
          >
            Назад
          </Link>
        </li>

        {visiblePages.map((page, idx) => (
          <li key={idx}>
            {page === '...' ? (
              <span className="px-3 py-1">...</span>
            ) : (
              <Link
                href={createPageUrl(page as number)}
                className={`px-3 py-1 rounded ${
                  currentPage === page
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-200 hover:bg-gray-300'
                }`}
              >
                {page}
              </Link>
            )}
          </li>
        ))}

        <li>
          <Link
            href={createPageUrl(currentPage + 1)}
            aria-disabled={currentPage === totalPages}
            className={`px-3 py-1 rounded ${
              currentPage === totalPages
                ? 'pointer-events-none opacity-50 bg-gray-200'
                : 'bg-gray-200 hover:bg-gray-300'
            }`}
          >
            Next
          </Link>
        </li>
      </ul>
    </nav>
  );
}