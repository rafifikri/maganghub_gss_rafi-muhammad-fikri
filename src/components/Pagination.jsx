import React from "react";

const Pagination = ({
  currentPage,
  totalPages,
  goToPage,
  goToNextPage,
  goToPrevPage,
  maxVisible = 5,
}) => {
  const pages = [];
  const half = Math.floor(maxVisible / 2);

  // Hitung start & end (sliding window)
  let start = currentPage - half;
  let end = currentPage + half;

  if (start < 2) {
    start = 2;
    end = Math.min(1 + maxVisible, totalPages - 1);
  }

  if (end > totalPages - 1) {
    end = totalPages - 1;
    start = Math.max(2, end - maxVisible + 1);
  }

  for (let i = start; i <= end; i++) pages.push(i);

  return (
    <div className="flex justify-center items-center space-x-2 mt-8">
      {/* Prev */}
      <button
        onClick={goToPrevPage}
        disabled={currentPage === 1}
        className={`w-10 h-10 flex items-center justify-center rounded-lg border text-lg
          ${
            currentPage === 1
              ? "border-gray-300 text-gray-400 cursor-not-allowed"
              : "border-gray-300 hover:bg-gray-100"
          }`}
        aria-label="Previous page"
      >
        &lt;
      </button>

      {/* Always show page 1 */}
      <button
        onClick={() => goToPage(1)}
        className={`w-10 h-10 flex items-center justify-center rounded-lg text-lg font-semibold border
          ${
            currentPage === 1
              ? "bg-blue-500 text-white border-blue-500"
              : "bg-white text-black border-gray-300 hover:bg-gray-100"
          }`}
      >
        1
      </button>

      {start > 2 && <span className="px-2">...</span>}

      {pages.map((num) => (
        <button
          key={num}
          onClick={() => goToPage(num)}
          className={`w-10 h-10 flex items-center justify-center rounded-lg text-lg font-semibold border
            ${
              num === currentPage
                ? "bg-blue-500 text-white border-blue-500"
                : "bg-white text-black border-gray-300 hover:bg-gray-100"
            }`}
        >
          {num}
        </button>
      ))}

      {end < totalPages - 1 && <span className="px-2">...</span>}

      {/* Last page */}
      {totalPages > 1 && (
        <button
          onClick={() => goToPage(totalPages)}
          className={`w-10 h-10 flex items-center justify-center rounded-lg text-lg font-semibold border
            ${
              currentPage === totalPages
                ? "bg-blue-500 text-white border-blue-500"
                : "bg-white text-black border-gray-300 hover:bg-gray-100"
            }`}
        >
          {totalPages}
        </button>
      )}

      {/* Next */}
      <button
        onClick={goToNextPage}
        disabled={currentPage === totalPages}
        className={`w-10 h-10 flex items-center justify-center rounded-lg border text-lg
          ${
            currentPage === totalPages
              ? "border-gray-300 text-gray-400 cursor-not-allowed"
              : "border-gray-300 hover:bg-gray-100"
          }`}
        aria-label="Next page"
      >
        &gt;
      </button>
    </div>
  );
};

export default Pagination;
