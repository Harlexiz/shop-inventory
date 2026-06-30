export function getPages(currentPage, totalPages) {
    if (totalPages <= 3) return Array.from({ length: totalPages }, (_, i) => i + 1);

    const pages = [];
    pages.push(1); // Always show first page

    if (currentPage > 3) pages.push('...');

    const start = Math.max(2, currentPage - 1);
    const end = Math.min(totalPages - 1, currentPage + 1);
    for (let i = start; i <= end; i++) pages.push(i);

    if (currentPage < totalPages - 2) pages.push('...');
    pages.push(totalPages);

    return pages;
}