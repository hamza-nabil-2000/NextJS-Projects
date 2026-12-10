import { Fragment } from "react";
import { LuChevronLeft, LuChevronRight, LuFileText } from "react-icons/lu";

function getPageNumbers(page, totalPages) {
  if (totalPages <= 5) {
    return Array.from({ length: totalPages }, (_, index) => index + 1);
  }

  const firstMiddlePage = Math.min(Math.max(page - 1, 2), totalPages - 3);
  return [1, firstMiddlePage, firstMiddlePage + 1, firstMiddlePage + 2, totalPages];
}

export default function ResultsPagination({
  page,
  totalPages,
  firstResult,
  lastResult,
  resultCount,
  resultLabel,
  label,
  onPageChange,
  showSinglePage = false,
}) {
  if (totalPages === 0 || (totalPages === 1 && !showSinglePage)) return null;

  return (
    <nav
      className="results-pagination"
      aria-label={label}
    >
      <p role="status">
        Showing {firstResult}–{lastResult} of {resultCount} {resultLabel}
      </p>
      <ul>
        <li>
          <button
            type="button"
            className="results-pagination-direction"
            aria-label="Previous page"
            disabled={page === 1}
            onClick={() => onPageChange(page - 1)}
          >
            <LuChevronLeft aria-hidden="true" />
            <span>Previous</span>
          </button>
        </li>
        {getPageNumbers(page, totalPages).map((number, index, pages) => (
          <Fragment key={number}>
            {number - pages[index - 1] > 1 && (
              <li className="results-pagination-gap" aria-hidden="true">…</li>
            )}
            <li>
              <button
                type="button"
                aria-label={`Page ${number}`}
                aria-current={number === page ? "page" : undefined}
                onClick={() => onPageChange(number)}
              >
                <LuFileText aria-hidden="true" />
                {number}
              </button>
            </li>
          </Fragment>
        ))}
        <li>
          <button
            type="button"
            className="results-pagination-direction"
            aria-label="Next page"
            disabled={page === totalPages}
            onClick={() => onPageChange(page + 1)}
          >
            <span>Next</span>
            <LuChevronRight aria-hidden="true" />
          </button>
        </li>
      </ul>
    </nav>
  );
}
