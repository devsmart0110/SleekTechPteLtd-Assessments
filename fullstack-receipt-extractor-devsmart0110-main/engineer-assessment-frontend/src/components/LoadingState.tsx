export default function LoadingState() {
  return (
    <div style={styles.container}>
      <div style={styles.loaderContainer}>
        <div style={styles.spinner}></div>
        <h2 style={styles.title}>Extracting Receipt Details...</h2>
        <p style={styles.description}>
          Please wait while we process your receipt image
        </p>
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
  loaderContainer: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '1.5rem',
  },
  spinner: {
    width: '60px',
    height: '60px',
    border: '6px solid #f3f3f3',
    borderTop: '6px solid #007bff',
    borderRadius: '50%',
    animation: 'spin 1s linear infinite',
  },
  title: {
    fontSize: '1.8rem',
    fontWeight: 'bold',
    color: '#333',
    margin: 0,
  },
  description: {
    fontSize: '1rem',
    color: '#666',
    margin: 0,
  },
};

// Add keyframes for spinner animation (only once)
if (!document.getElementById('spinner-keyframes')) {
  const styleSheet = document.createElement('style');
  styleSheet.id = 'spinner-keyframes';
  styleSheet.textContent = `
    @keyframes spin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }
  `;
  document.head.appendChild(styleSheet);
}

