import { useState, useMemo } from 'react';
import PropTypes from 'prop-types';

const DAYS = ['日', '一', '二', '三', '四', '五', '六'];
const MONTHS = [
  '一月', '二月', '三月', '四月', '五月', '六月',
  '七月', '八月', '九月', '十月', '十一月', '十二月'
];

export function Calendar({ selectedDate, onSelectDate, datesWithEntries = new Set() }) {
  const [currentMonth, setCurrentMonth] = useState(new Date());

  const today = useMemo(() => {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    return d;
  }, []);

  const year = currentMonth.getFullYear();
  const month = currentMonth.getMonth();

  const firstDayOfMonth = useMemo(() => new Date(year, month, 1), [year, month]);
  const lastDayOfMonth = useMemo(() => new Date(year, month + 1, 0), [year, month]);

  const startPadding = firstDayOfMonth.getDay();
  const daysInMonth = lastDayOfMonth.getDate();

  const days = useMemo(() => {
    const result = [];

    // Add padding days from previous month
    for (let i = startPadding - 1; i >= 0; i--) {
      const date = new Date(year, month, -i);
      result.push({ date, isCurrentMonth: false });
    }

    // Add days of current month
    for (let d = 1; d <= daysInMonth; d++) {
      const date = new Date(year, month, d);
      result.push({ date, isCurrentMonth: true });
    }

    // Add padding days from next month
    const remaining = 42 - result.length; // 6 rows * 7 days
    for (let i = 1; i <= remaining; i++) {
      const date = new Date(year, month + 1, i);
      result.push({ date, isCurrentMonth: false });
    }

    return result;
  }, [year, month, startPadding, daysInMonth]);

  const goToPrevMonth = () => {
    setCurrentMonth(new Date(year, month - 1, 1));
  };

  const goToNextMonth = () => {
    setCurrentMonth(new Date(year, month + 1, 1));
  };

  const goToToday = () => {
    setCurrentMonth(new Date(today.getFullYear(), today.getMonth(), 1));
    onSelectDate(today);
  };

  const isSelected = (date) => {
    if (!selectedDate) return false;
    return date.toDateString() === selectedDate.toDateString();
  };

  const hasEntry = (date) => {
    return datesWithEntries.has(date.toISOString().split('T')[0]);
  };

  const isToday = (date) => {
    return date.toDateString() === today.toDateString();
  };

  return (
    <div className="calendar">
      <div className="calendar-header">
        <h3 className="calendar-title">
          {MONTHS[month]} {year}
        </h3>
        <div className="calendar-nav">
          <button
            type="button"
            onClick={goToPrevMonth}
            className="calendar-nav-btn"
            aria-label="Previous month"
          >
            ‹
          </button>
          <button
            type="button"
            onClick={goToToday}
            className="calendar-nav-btn calendar-today-btn"
          >
            今天
          </button>
          <button
            type="button"
            onClick={goToNextMonth}
            className="calendar-nav-btn"
            aria-label="Next month"
          >
            ›
          </button>
        </div>
      </div>

      <div className="calendar-grid">
        {DAYS.map((day) => (
          <div key={day} className="calendar-day-header">
            {day}
          </div>
        ))}

        {days.map(({ date, isCurrentMonth }, index) => (
          <button
            key={index}
            type="button"
            className={`calendar-day ${!isCurrentMonth ? 'calendar-day-other-month' : ''} ${
              isToday(date) ? 'calendar-day-today' : ''
            } ${isSelected(date) ? 'calendar-day-selected' : ''}`}
            onClick={() => isCurrentMonth && onSelectDate(date)}
            disabled={!isCurrentMonth}
            aria-label={date.toDateString()}
            aria-pressed={isSelected(date)}
          >
            {date.getDate()}
            {isCurrentMonth && hasEntry(date) && (
              <span className="calendar-day-indicator" aria-hidden="true" />
            )}
          </button>
        ))}
      </div>
    </div>
  );
}

Calendar.propTypes = {
  selectedDate: PropTypes.instanceOf(Date),
  onSelectDate: PropTypes.func.isRequired,
  datesWithEntries: PropTypes.instanceOf(Set),
};
