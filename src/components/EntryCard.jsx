import PropTypes from 'prop-types';

const MOODS = [
  { emoji: '😊', label: '开心', color: '#F5C542' },
  { emoji: '😢', label: '难过', color: '#7EB8D4' },
  { emoji: '😡', label: '生气', color: '#D47474' },
  { emoji: '🤔', label: '思考', color: '#A894D4' },
  { emoji: '💡', label: '灵感', color: '#6BC9A6' },
  { emoji: '❤️', label: '爱心', color: '#E594B0' },
  { emoji: '😴', label: '困了', color: '#A8A8A8' },
  { emoji: '🎉', label: '庆祝', color: '#E5A84B' },
];

const getMoodColor = (emoji) => {
  const mood = MOODS.find(m => m.emoji === emoji);
  return mood ? mood.color : '#A8A8A8';
};

export function EntryCard({ entry, onEdit, onDelete, onTagClick }) {
  const formatDate = (isoString) => {
    const date = new Date(isoString);
    return date.toLocaleDateString('zh-CN', {
      weekday: 'short',
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const formatTime = (isoString) => {
    const date = new Date(isoString);
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="card entry-card" style={{ padding: 'var(--space-xl)' }}>
      <div className="entry-card-header">
        <span className="entry-card-mood" title="Mood" style={{ backgroundColor: getMoodColor(entry.mood) }}>
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <circle cx="10" cy="10" r="8" fill="currentColor" opacity="0.2"/>
            <circle cx="10" cy="10" r="4" fill="currentColor"/>
          </svg>
        </span>
        <div className="entry-card-actions">
          <button
            type="button"
            onClick={() => onEdit(entry)}
            className="btn btn-icon btn-secondary"
            aria-label="编辑记录"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M11.5 2.5l2 2-8 8H3.5v-2l8-8z"/>
              <path d="M10 4l2 2"/>
            </svg>
          </button>
          <button
            type="button"
            onClick={() => onDelete(entry.id)}
            className="btn btn-icon btn-danger"
            aria-label="删除记录"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M3 4h10M6 4V3a1 1 0 011-1h2a1 1 0 011 1v1M12 4v9a1 1 0 01-1 1H5a1 1 0 01-1-1V4"/>
              <path d="M7 7v4M9 7v4"/>
            </svg>
          </button>
        </div>
      </div>

      <div className="entry-card-content">{entry.textContent}</div>

      {entry.photo && (
        <img
          src={entry.photo}
          alt="Entry attachment"
          className="entry-card-photo"
          loading="lazy"
        />
      )}

      {entry.tags.length > 0 && (
        <div className="entry-card-tags">
          {entry.tags.map((tag) => (
            <span
              key={tag}
              className="tag tag-clickable"
              onClick={() => onTagClick && onTagClick(tag)}
            >
              {tag}
            </span>
          ))}
        </div>
      )}

      <div className="entry-card-footer">
        <span className="entry-card-date">{formatDate(entry.dateCreated)}</span>
        <span className="entry-card-timestamp">{formatTime(entry.dateCreated)}</span>
      </div>
    </div>
  );
}

EntryCard.propTypes = {
  entry: PropTypes.shape({
    id: PropTypes.string.isRequired,
    textContent: PropTypes.string.isRequired,
    mood: PropTypes.string.isRequired,
    tags: PropTypes.arrayOf(PropTypes.string),
    photo: PropTypes.string,
    dateCreated: PropTypes.string.isRequired,
    dateModified: PropTypes.string.isRequired,
  }).isRequired,
  onEdit: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
  onTagClick: PropTypes.func,
};
