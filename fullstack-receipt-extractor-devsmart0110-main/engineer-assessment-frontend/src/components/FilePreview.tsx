import { useEffect, useState } from 'react';

interface FilePreviewProps {
  file: File;
  onCancel: () => void;
  onSubmit: () => void;
}

export default function FilePreview({ file, onCancel, onSubmit }: FilePreviewProps) {
  const [fileUrl, setFileUrl] = useState<string>('');

  useEffect(() => {
    const url = URL.createObjectURL(file);
    setFileUrl(url);

    return () => {
      URL.revokeObjectURL(url);
    };
  }, [file]);

  const formatFileSize = (bytes: number): string => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(2) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(2) + ' MB';
  };

  const getFileExtension = (filename: string): string => {
    return filename.split('.').pop()?.toUpperCase() || '';
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Selected File</h2>
      <div style={styles.previewContainer}>
        {fileUrl && <img src={fileUrl} alt="Receipt preview" style={styles.previewImage} />}
        <div style={styles.fileInfo}>
          <div style={styles.fileName}>{file.name}</div>
          <div style={styles.fileDetails}>
            <span style={styles.fileExtension}>{getFileExtension(file.name)}</span>
            <span style={styles.fileSize}>{formatFileSize(file.size)}</span>
          </div>
        </div>
      </div>
      <div style={styles.buttonContainer}>
        <button onClick={onCancel} style={styles.cancelButton}>
          Cancel
        </button>
        <button onClick={onSubmit} style={styles.submitButton}>
          Extract Details
        </button>
      </div>
    </div>
  );
}

const styles: { [key: string]: React.CSSProperties } = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    minHeight: '100vh',
    padding: '2rem',
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: '2rem',
    fontWeight: 'bold',
    marginBottom: '2rem',
    color: '#333',
  },
  previewContainer: {
    backgroundColor: 'white',
    borderRadius: '12px',
    padding: '2rem',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
    maxWidth: '600px',
    width: '100%',
    marginBottom: '2rem',
  },
  previewImage: {
    width: '100%',
    maxHeight: '400px',
    objectFit: 'contain',
    borderRadius: '8px',
    marginBottom: '1rem',
  },
  fileInfo: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem',
  },
  fileName: {
    fontSize: '1.1rem',
    fontWeight: '600',
    color: '#333',
  },
  fileDetails: {
    display: 'flex',
    gap: '1rem',
    fontSize: '0.9rem',
    color: '#666',
  },
  fileExtension: {
    padding: '0.25rem 0.75rem',
    backgroundColor: '#e9ecef',
    borderRadius: '4px',
    fontWeight: '600',
  },
  fileSize: {
    display: 'flex',
    alignItems: 'center',
  },
  buttonContainer: {
    display: 'flex',
    gap: '1rem',
  },
  cancelButton: {
    padding: '0.75rem 2rem',
    fontSize: '1rem',
    backgroundColor: '#6c757d',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    fontWeight: '600',
    transition: 'background-color 0.2s',
  },
  submitButton: {
    padding: '0.75rem 2rem',
    fontSize: '1rem',
    backgroundColor: '#28a745',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    fontWeight: '600',
    transition: 'background-color 0.2s',
  },
};

