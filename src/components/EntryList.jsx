import PropTypes from 'prop-types';
import { EntryCard } from './EntryCard';

export function EntryList({ entries, onEdit, onDelete, onTagClick }) {
  if (entries.length === 0) {
    return (
      <div className="empty-state">
        <span className="empty-state-icon">📝</span>
        <p>还没有记录</p>
        <p>点击&quot;添加记录&quot;写下你的第一条日记吧！</p>
      </div>
    );
  }

  return (
    <div className="entry-list">
      {entries.map((entry) => (
        <EntryCard
          key={entry.id}
          entry={entry}
          onEdit={onEdit}
          onDelete={onDelete}
          onTagClick={onTagClick}
        />
      ))}
    </div>
  );
}

EntryList.propTypes = {
  entries: PropTypes.arrayOf(PropTypes.object).isRequired,
  onEdit: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
  onTagClick: PropTypes.func,
};
