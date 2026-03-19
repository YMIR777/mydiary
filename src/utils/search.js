// Search utility functions

export function searchEntries(entries, query) {
  if (!query || !query.trim()) {
    return entries;
  }

  const lowerQuery = query.toLowerCase();

  return entries.filter((entry) => {
    // Search in text content
    if (entry.textContent.toLowerCase().includes(lowerQuery)) {
      return true;
    }

    // Search in mood (exact or partial)
    if (entry.mood.toLowerCase().includes(lowerQuery)) {
      return true;
    }

    // Search in tags
    if (entry.tags.some((tag) => tag.toLowerCase().includes(lowerQuery))) {
      return true;
    }

    return false;
  });
}

export function filterByDate(entries, date) {
  if (!date) {
    return entries;
  }

  const dateStr = date instanceof Date
    ? date.toISOString().split('T')[0]
    : date;

  return entries.filter((entry) => entry.dateCreated.split('T')[0] === dateStr);
}

export function filterByTag(entries, tag) {
  if (!tag) {
    return entries;
  }

  return entries.filter((entry) => entry.tags.includes(tag));
}
