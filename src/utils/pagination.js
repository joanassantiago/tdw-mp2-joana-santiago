export function getPages(page, totalPages) {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }

  const visible = [1, page - 1, page, page + 1, totalPages]
    .filter((p) => p >= 1 && p <= totalPages)
    .filter((p, i, list) => list.indexOf(p) === i)
    .sort((a, b) => a - b);

  const pages = [];
  visible.forEach((p, i) => {
    const previous = visible[i - 1];
    if (previous && p - previous === 2) pages.push(previous + 1);
    if (previous && p - previous > 2) pages.push("…");
    pages.push(p);
  });
  return pages;
}
