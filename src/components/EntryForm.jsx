import { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import { MoodPicker } from './MoodPicker';
import { TagInput } from './TagInput';
import { PhotoUpload } from './PhotoUpload';

export function EntryForm({ entry, onSave, onCancel }) {
  const [textContent, setTextContent] = useState('');
  const [mood, setMood] = useState('😊');
  const [tags, setTags] = useState([]);
  const [photo, setPhoto] = useState(null);

  useEffect(() => {
    if (entry) {
      setTextContent(entry.textContent || '');
      setMood(entry.mood || '😊');
      setTags(entry.tags || []);
      setPhoto(entry.photo || null);
    } else {
      setTextContent('');
      setMood('😊');
      setTags([]);
      setPhoto(null);
    }
  }, [entry]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!textContent.trim()) return;

    onSave({
      textContent: textContent.trim(),
      mood,
      tags,
      photo,
    });
  };

  return (
    <div className="modal-overlay" onClick={onCancel}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ padding: 'var(--space-2xl)' }}>
        <h2 style={{ marginBottom: 'var(--space-xl)', fontWeight: 600 }}>{entry ? '编辑记录' : '新记录'}</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label" htmlFor="mood">
              今天心情如何？
            </label>
            <MoodPicker value={mood} onChange={setMood} />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="textContent">
              写下你的想法...
            </label>
            <textarea
              id="textContent"
              className="input textarea"
              value={textContent}
              onChange={(e) => setTextContent(e.target.value)}
              placeholder="写下今天的心情..."
              rows={6}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">标签（可选）</label>
            <TagInput value={tags} onChange={setTags} />
          </div>

          <div className="form-group">
            <label className="form-label">照片（可选）</label>
            <PhotoUpload value={photo} onChange={setPhoto} />
          </div>

          <div className="form-actions">
            <button type="button" onClick={onCancel} className="btn btn-secondary">
              取消
            </button>
            <button type="submit" className="btn btn-primary">
              {entry ? '保存' : '添加'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

EntryForm.propTypes = {
  entry: PropTypes.object,
  onSave: PropTypes.func.isRequired,
  onCancel: PropTypes.func.isRequired,
};
