import { useState } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { useEntries } from './hooks/useEntries';
import { Header } from './components/Header';
import { Calendar } from './components/Calendar';
import { EntryList } from './components/EntryList';
import { EntryForm } from './components/EntryForm';
import './styles/index.css';

function AppContent() {
  const {
    entries,
    addEntry,
    updateEntry,
    deleteEntry,
    searchQuery,
    setSearchQuery,
    selectedDate,
    setSelectedDate,
    selectedTag,
    setSelectedTag,
    datesWithEntries,
  } = useEntries();

  const [showForm, setShowForm] = useState(false);
  const [editingEntry, setEditingEntry] = useState(null);
  const [view, setView] = useState('list'); // 'list' or 'calendar'

  const handleSave = (entryData) => {
    if (editingEntry) {
      updateEntry(editingEntry.id, entryData);
    } else {
      addEntry(entryData);
    }
    setShowForm(false);
    setEditingEntry(null);
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingEntry(null);
  };

  const handleEdit = (entry) => {
    setEditingEntry(entry);
    setShowForm(true);
  };

  const handleDelete = (id) => {
    if (window.confirm('确定要删除这条记录吗？')) {
      deleteEntry(id);
    }
  };

  const handleTagClick = (tag) => {
    setSelectedTag(selectedTag === tag ? null : tag);
    setSelectedDate(null);
  };

  const handleToggleForm = () => {
    if (showForm && editingEntry) {
      setEditingEntry(null);
    } else {
      setShowForm(!showForm);
    }
  };

  const handleClearFilters = () => {
    setSearchQuery('');
    setSelectedDate(null);
    setSelectedTag(null);
  };

  const hasActiveFilters = searchQuery || selectedDate || selectedTag;

  return (
    <div className="app">
      <Header
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onToggleForm={handleToggleForm}
      />

      <main className="container" style={{ padding: 'var(--space-xl) var(--space-lg)' }}>
        <div className="view-toggle" style={{ marginBottom: 'var(--space-xl)', display: 'flex', gap: 'var(--space-md)' }}>
          <button
            type="button"
            className={`btn ${view === 'list' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setView('list')}
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
              <line x1="3" y1="4" x2="13" y2="4"/>
              <line x1="3" y1="8" x2="13" y2="8"/>
              <line x1="3" y1="12" x2="13" y2="12"/>
            </svg>
            列表
          </button>
          <button
            type="button"
            className={`btn ${view === 'calendar' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setView('calendar')}
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
              <rect x="2" y="3" width="12" height="11" rx="1"/>
              <line x1="2" y1="7" x2="14" y2="7"/>
              <line x1="5" y1="1" x2="5" y2="4"/>
              <line x1="11" y1="1" x2="11" y2="4"/>
            </svg>
            日历
          </button>
        </div>

        {view === 'calendar' && (
          <div style={{ marginBottom: 'var(--space-xl)', maxWidth: '400px' }}>
            <Calendar
              selectedDate={selectedDate}
              onSelectDate={(date) => {
                setSelectedDate(date);
                setSearchQuery('');
                setSelectedTag(null);
              }}
              datesWithEntries={datesWithEntries}
            />
          </div>
        )}

        {hasActiveFilters && (
          <div style={{ marginBottom: 'var(--space-md)', display: 'flex', alignItems: 'center', gap: 'var(--space-sm)' }}>
            <span style={{ color: 'var(--text-secondary)', fontSize: 'var(--font-size-sm)' }}>
              显示筛选结果
            </span>
            <button type="button" onClick={handleClearFilters} className="btn btn-secondary" style={{ padding: 'var(--space-xs) var(--space-sm)', fontSize: 'var(--font-size-xs)' }}>
              清除筛选
            </button>
          </div>
        )}

        <EntryList
          entries={entries}
          onEdit={handleEdit}
          onDelete={handleDelete}
          onTagClick={handleTagClick}
        />
      </main>

      {showForm && (
        <EntryForm
          entry={editingEntry}
          onSave={handleSave}
          onCancel={handleCancel}
        />
      )}
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}
