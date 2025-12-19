interface ErrorStateProps {
  error: string;
  onRetry: () => void;
}

export default function ErrorState({ error, onRetry }: ErrorStateProps) {
  return (
    <div style={styles.container}>
      <div style={styles.errorContainer}>
        <div style={styles.errorIcon}>⚠️</div>
        <h2 style={styles.title}>Error</h2>
        <p style={styles.errorMessage}>{error}</p>
        <button onClick={onRetry} style={styles.retryButton}>
          Try Again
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
    justifyContent: 'center',
    minHeight: '100vh',
    padding: '2rem',
    backgroundColor: '#f5f5f5',
  },
  errorContainer: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '1.5rem',
    backgroundColor: 'white',
    borderRadius: '12px',
    padding: '3rem',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
    maxWidth: '500px',
    width: '100%',
  },
  errorIcon: {
    fontSize: '4rem',
  },
  title: {
    fontSize: '1.8rem',
    fontWeight: 'bold',
    color: '#dc3545',
    margin: 0,
  },
  errorMessage: {
    fontSize: '1rem',
    color: '#666',
    textAlign: 'center',
    margin: 0,
  },
  retryButton: {
    padding: '0.75rem 2rem',
    fontSize: '1rem',
    backgroundColor: '#007bff',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    fontWeight: '600',
    transition: 'background-color 0.2s',
  },
};

