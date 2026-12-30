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

export function updateVaultItem(items, id, changes) {
  if (!items.some((item) => item.id === id)) return items;
  return items.map((item) => item.id === id ? { ...item, ...changes } : item);
}

export function removeVaultItem(items, id) {
  return items.filter((item) => item.id !== id);
}
