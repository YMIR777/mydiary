import { useState, useRef } from 'react';
import PropTypes from 'prop-types';
import { compressImage, isImageFile } from '../utils/image';

export function PhotoUpload({ value, onChange }) {
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState(null);
  const inputRef = useRef(null);

  const handleFileChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!isImageFile(file)) {
      setError('Please select an image file');
      return;
    }

    setIsUploading(true);
    setError(null);

    try {
      const base64 = await compressImage(file);
      onChange(base64);
    } catch (err) {
      setError('Failed to process image');
      console.error(err);
    } finally {
      setIsUploading(false);
    }

    // Reset input
    if (inputRef.current) {
      inputRef.current.value = '';
    }
  };

  const handleClick = () => {
    inputRef.current?.click();
  };

  const handleRemove = (e) => {
    e.stopPropagation();
    onChange(null);
  };

  if (value) {
    return (
      <div className="photo-upload photo-upload-preview-container">
        <img src={value} alt="Uploaded" className="photo-upload-preview" />
        <button type="button" onClick={handleRemove} className="btn btn-secondary">
          Remove Photo
        </button>
      </div>
    );
  }

  return (
    <div
      className="photo-upload"
      onClick={handleClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && handleClick()}
    >
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        style={{ display: 'none' }}
        aria-hidden="true"
      />
      {isUploading ? (
        <span>Processing...</span>
      ) : (
        <>
          <span className="photo-upload-icon">📷</span>
          <span>Click to upload a photo (optional)</span>
        </>
      )}
      {error && <span className="photo-upload-error">{error}</span>}
    </div>
  );
}

PhotoUpload.propTypes = {
  value: PropTypes.string,
  onChange: PropTypes.func.isRequired,
};
