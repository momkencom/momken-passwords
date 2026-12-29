export function filterVaultItems(items, category = "all", query = "") {
  const normalizedQuery = query.trim().toLocaleLowerCase();

  return items.filter((item) => {
    const matchesCategory = category === "all" || item.category === category;
    if (!matchesCategory) return false;
    if (!normalizedQuery) return true;

    return [item.title, item.username, item.domain]
      .some((value) => value.toLocaleLowerCase().includes(normalizedQuery));
  });
}
