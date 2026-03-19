import PropTypes from 'prop-types';

// SVG Icons for each mood - minimal, elegant design
const MoodIcons = {
  happy: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <path d="M6 14C6 14 7.5 18 12 18C16.5 18 18 14 18 14" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
      <circle cx="8" cy="10" r="1.5" fill="currentColor"/>
      <circle cx="16" cy="10" r="1.5" fill="currentColor"/>
    </svg>
  ),
  sad: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <path d="M12 7C12 7 9 10 9 13C9 15 10.5 17 12 17C13.5 17 15 15 15 13C15 10 12 7 12 7Z" fill="currentColor" opacity="0.6"/>
      <circle cx="8" cy="10" r="1.5" fill="currentColor"/>
      <circle cx="16" cy="10" r="1.5" fill="currentColor"/>
      <path d="M6 16C6 16 7.5 14 12 14C16.5 14 18 16 18 16" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    </svg>
  ),
  angry: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <path d="M13 7L11 10M11 7L13 10" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
      <path d="M10 7L8 10" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
      <circle cx="8" cy="10" r="1.5" fill="currentColor"/>
      <circle cx="16" cy="10" r="1.5" fill="currentColor"/>
      <path d="M8 16L10 14L12 17L14 14L16 16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  thinking: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="3" fill="currentColor" opacity="0.3"/>
      <circle cx="12" cy="12" r="6" stroke="currentColor" strokeWidth="2"/>
      <path d="M12 9V8M12 16V15" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    </svg>
  ),
  inspired: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <path d="M12 3C12 3 8 7 8 11C8 14 10 16 12 17C14 16 16 14 16 11C16 7 12 3 12 3Z" fill="currentColor" opacity="0.4"/>
      <path d="M12 3C12 3 8 7 8 11C8 14 10 16 12 17C14 16 16 14 16 11C16 7 12 3 12 3Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M9 18H15M12 15V18" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
      <circle cx="12" cy="11" r="2" fill="currentColor"/>
    </svg>
  ),
  love: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <path d="M12 6C12 6 5 10 5 14C5 17.5 7.5 20 11 20C12.5 20 12 19 12 19C12 19 11.5 20 13 20C16.5 20 19 17.5 19 14C19 10 12 6 12 6Z" fill="currentColor" opacity="0.4"/>
      <path d="M12 6C12 6 5 10 5 14C5 17.5 7.5 20 11 20C12.5 20 12 19 12 19C12 19 11.5 20 13 20C16.5 20 19 17.5 19 14C19 10 12 6 12 6Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  tired: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <path d="M16 10C16 10 17 12 15 14C17 13 17 10 16 10Z" fill="currentColor" opacity="0.5"/>
      <path d="M13 8C13 8 14.5 10 12 12C14.5 11 14.5 8 13 8Z" fill="currentColor" opacity="0.3"/>
      <circle cx="10" cy="12" r="6" fill="currentColor" opacity="0.3"/>
      <circle cx="10" cy="12" r="6" stroke="currentColor" strokeWidth="2"/>
      <circle cx="7" cy="10" r="1" fill="currentColor"/>
      <circle cx="13" cy="10" r="1" fill="currentColor"/>
      <path d="M6 15C7 14 8 14 9 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      <text x="16" y="8" fontSize="6" fill="currentColor" fontWeight="bold">z</text>
      <text x="18" y="6" fontSize="5" fill="currentColor" fontWeight="bold">z</text>
    </svg>
  ),
  celebrating: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <circle cx="6" cy="8" r="1.5" fill="currentColor"/>
      <circle cx="18" cy="6" r="1" fill="currentColor"/>
      <circle cx="16" cy="16" r="1.5" fill="currentColor"/>
      <circle cx="8" cy="18" r="1" fill="currentColor"/>
      <circle cx="12" cy="4" r="1" fill="currentColor"/>
      <path d="M12 22L14 17L12 14L10 17L12 22Z" fill="currentColor" opacity="0.6"/>
      <path d="M12 14V10" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
      <circle cx="6" cy="12" r="1" fill="currentColor" opacity="0.5"/>
      <circle cx="18" cy="12" r="1" fill="currentColor" opacity="0.5"/>
    </svg>
  ),
};

const MOODS = [
  { emoji: '😊', label: '开心', color: '#F5C542', icon: 'happy', bgGlow: 'rgba(245, 197, 66, 0.3)' },
  { emoji: '😢', label: '难过', color: '#5B9BD5', icon: 'sad', bgGlow: 'rgba(91, 155, 213, 0.3)' },
  { emoji: '😡', label: '生气', color: '#D47474', icon: 'angry', bgGlow: 'rgba(212, 116, 116, 0.3)' },
  { emoji: '🤔', label: '思考', color: 'var(--mood-thinking)', icon: 'thinking', bgGlow: 'rgba(168, 148, 212, 0.3)' },
  { emoji: '💡', label: '灵感', color: '#F5A623', icon: 'inspired', bgGlow: 'rgba(245, 166, 35, 0.3)' },
  { emoji: '❤️', label: '爱心', color: '#E57494', icon: 'love', bgGlow: 'rgba(229, 116, 148, 0.3)' },
  { emoji: '😴', label: '困了', color: '#8BA4B8', icon: 'tired', bgGlow: 'rgba(139, 164, 184, 0.3)' },
  { emoji: '🎉', label: '庆祝', color: '#E5A84B', icon: 'celebrating', bgGlow: 'rgba(229, 168, 75, 0.3)' },
];

export function MoodPicker({ value, onChange }) {
  return (
    <div className="mood-picker" role="radiogroup" aria-label="Select mood">
      {MOODS.map(({ emoji, label, color, icon, bgGlow }) => (
        <button
          key={emoji}
          type="button"
          className={`mood-btn ${value === emoji ? 'selected' : ''}`}
          onClick={() => onChange(emoji)}
          aria-label={label}
          aria-pressed={value === emoji}
          title={label}
          style={{
            '--mood-color': color,
            '--mood-glow': bgGlow,
          }}
        >
          <span
            className="mood-icon"
            style={{ backgroundColor: color }}
          >
            {MoodIcons[icon]}
          </span>
          <span className="mood-label">{label}</span>
        </button>
      ))}
    </div>
  );
}

MoodPicker.propTypes = {
  value: PropTypes.string.isRequired,
  onChange: PropTypes.func.isRequired,
};

export { MOODS };
