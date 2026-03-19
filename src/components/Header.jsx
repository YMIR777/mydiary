import PropTypes from 'prop-types';
import { useTheme } from '../hooks/useTheme';

export function Header({ searchQuery, onSearchChange, onToggleForm }) {
  const { toggleTheme, isDark } = useTheme();

  return (
    <header className="header">
      <h1 className="header-title" style={{ fontFamily: 'var(--font-family)' }}>
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" style={{ marginRight: '8px', verticalAlign: 'middle' }}>
          <rect x="3" y="4" width="18" height="22" rx="2" stroke="currentColor" strokeWidth="2" fill="none"/>
          <path d="M7 4V2a2 2 0 012-2h6a2 2 0 012 2v2" stroke="currentColor" strokeWidth="2"/>
          <line x1="7" y1="10" x2="17" y2="10" stroke="currentColor" strokeWidth="2"/>
          <line x1="7" y1="15" x2="15" y2="15" stroke="currentColor" strokeWidth="2"/>
          <line x1="7" y1="20" x2="13" y2="20" stroke="currentColor" strokeWidth="2"/>
        </svg>
        小黒秋 city
      </h1>

      <div className="search-container">
        <span className="search-icon" aria-hidden="true">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
            <circle cx="7" cy="7" r="5"/>
            <path d="M11 11l3 3"/>
          </svg>
        </span>
        <input
          type="search"
          className="input search-input"
          placeholder="搜索..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          aria-label="搜索日记"
        />
        {searchQuery && (
          <button
            type="button"
            onClick={() => onSearchChange('')}
            className="search-clear"
            aria-label="清除搜索"
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M3 3l8 8M11 3l-8 8"/>
            </svg>
          </button>
        )}
      </div>

      <div className="header-actions">
        <button
          type="button"
          onClick={toggleTheme}
          className="btn btn-icon btn-secondary"
          aria-label={isDark ? '切换到日间模式' : '切换到夜间模式'}
          title={isDark ? '日间模式' : '夜间模式'}
        >
          {isDark ? (
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5">
              <circle cx="9" cy="9" r="4"/>
              <path d="M9 2v2M9 14v2M2 9h2M14 9h2M4.2 4.2l1.4 1.4M12.4 12.4l1.4 1.4M4.2 13.8l1.4-1.4M12.4 5.6l1.4-1.4"/>
            </svg>
          ) : (
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M14.5 10.5a6 6 0 11-8.5-8.5 6 6 0 018.5 8.5z"/>
            </svg>
          )}
        </button>

        <button
          type="button"
          onClick={onToggleForm}
          className="btn btn-primary"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M8 3v10M3 8h10"/>
          </svg>
          添加记录
        </button>
      </div>
    </header>
  );
}

Header.propTypes = {
  searchQuery: PropTypes.string.isRequired,
  onSearchChange: PropTypes.func.isRequired,
  onToggleForm: PropTypes.func.isRequired,
};
