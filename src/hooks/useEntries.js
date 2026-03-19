import { useState, useCallback, useMemo } from 'react';
import { getItem, setItem, generateId } from '../utils/storage';

const VALID_MOODS = ['😊', '😢', '😡', '🤔', '💡', '❤️', '😴', '🎉'];

export function useEntries() {
  const [entries, setEntries] = useState(() => getItem('entries', []));
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTag, setSelectedTag] = useState(null);

  const persistEntries = useCallback((newEntries) => {
    setItem('entries', newEntries);
    setEntries(newEntries);
  }, []);

  const addEntry = useCallback((entryData) => {
    const now = new Date().toISOString();
    const newEntry = {
      id: generateId(),
      dateCreated: now,
      dateModified: now,
      textContent: entryData.textContent || '',
      mood: entryData.mood || '😊',
      tags: entryData.tags || [],
      photo: entryData.photo || null,
    };

    const newEntries = [newEntry, ...entries];
    persistEntries(newEntries);
    return newEntry;
  }, [entries, persistEntries]);

  const updateEntry = useCallback((id, updates) => {
    const newEntries = entries.map((entry) => {
      if (entry.id === id) {
        return {
          ...entry,
          ...updates,
          dateModified: new Date().toISOString(),
        };
      }
      return entry;
    });
    persistEntries(newEntries);
  }, [entries, persistEntries]);

  const deleteEntry = useCallback((id) => {
    const newEntries = entries.filter((entry) => entry.id !== id);
    persistEntries(newEntries);
  }, [entries, persistEntries]);

  const filteredEntries = useMemo(() => {
    let result = [...entries];

    // Filter by search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      result = result.filter((entry) =>
        entry.textContent.toLowerCase().includes(query) ||
        entry.mood.includes(query) ||
        entry.tags.some((tag) => tag.toLowerCase().includes(query))
      );
    }

    // Filter by selected date
    if (selectedDate) {
      const dateStr = selectedDate.toISOString().split('T')[0];
      result = result.filter((entry) => entry.dateCreated.split('T')[0] === dateStr);
    }

    // Filter by selected tag
    if (selectedTag) {
      result = result.filter((entry) => entry.tags.includes(selectedTag));
    }

    // Sort by date descending
    result.sort((a, b) => new Date(b.dateCreated) - new Date(a.dateCreated));

    return result;
  }, [entries, searchQuery, selectedDate, selectedTag]);

  const allTags = useMemo(() => {
    const tagSet = new Set();
    entries.forEach((entry) => entry.tags.forEach((tag) => tagSet.add(tag)));
    return Array.from(tagSet).sort();
  }, [entries]);

  const datesWithEntries = useMemo(() => {
    const dates = new Set();
    entries.forEach((entry) => {
      dates.add(entry.dateCreated.split('T')[0]);
    });
    return dates;
  }, [entries]);

  return {
    entries: filteredEntries,
    allEntries: entries,
    addEntry,
    updateEntry,
    deleteEntry,
    searchQuery,
    setSearchQuery,
    selectedDate,
    setSelectedDate,
    selectedTag,
    setSelectedTag,
    allTags,
    datesWithEntries,
    validMoods: VALID_MOODS,
  };
}
