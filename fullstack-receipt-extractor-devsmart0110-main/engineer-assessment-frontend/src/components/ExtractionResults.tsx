import { ReceiptExtraction } from '../types';

interface ExtractionResultsProps {
  extraction: ReceiptExtraction;
  onNewExtraction: () => void;
  apiBaseUrl?: string;
}

export default function ExtractionResults({
  extraction,
  onNewExtraction,
  apiBaseUrl = 'http://localhost:3000',
}: ExtractionResultsProps) {
  const formatCurrency = (amount: number, currency: string): string => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency,
    }).format(amount);
  };

  const imageUrl = extraction.image_url.startsWith('http')
    ? extraction.image_url
    : `${apiBaseUrl}${extraction.image_url}`;

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Extraction Results</h2>
      <div style={styles.content}>
        <div style={styles.imageSection}>
          <img src={imageUrl} alt="Receipt" style={styles.receiptImage} />
        </div>
        <div style={styles.detailsSection}>
          <div style={styles.detailsContainer}>
            <div style={styles.detailRow}>
              <span style={styles.detailLabel}>Date:</span>
              <span style={styles.detailValue}>{extraction.date}</span>
            </div>
            <div style={styles.detailRow}>
              <span style={styles.detailLabel}>Currency:</span>
              <span style={styles.detailValue}>{extraction.currency}</span>
            </div>
            <div style={styles.detailRow}>
              <span style={styles.detailLabel}>Vendor:</span>
              <span style={styles.detailValue}>{extraction.vendor_name}</span>
            </div>
            <div style={styles.divider}></div>
            <div style={styles.itemsSection}>
              <h3 style={styles.itemsTitle}>Items:</h3>
              <div style={styles.itemsList}>
                {extraction.receipt_items.map((item, index) => (
                  <div key={index} style={styles.itemRow}>
                    <span style={styles.itemName}>{item.item_name}</span>
                    <span style={styles.itemCost}>
                      {formatCurrency(item.item_cost, extraction.currency)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
            <div style={styles.divider}></div>
            <div style={styles.summarySection}>
              <div style={styles.summaryRow}>
                <span style={styles.summaryLabel}>Tax:</span>
                <span style={styles.summaryValue}>
                  {formatCurrency(extraction.tax, extraction.currency)}
                </span>
              </div>
              <div style={styles.totalRow}>
                <span style={styles.totalLabel}>Total:</span>
                <span style={styles.totalValue}>
                  {formatCurrency(extraction.total, extraction.currency)}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <button onClick={onNewExtraction} style={styles.newExtractionButton}>
        Extract Another Receipt
      </button>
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
  content: {
    display: 'flex',
    gap: '2rem',
    maxWidth: '1200px',
    width: '100%',
    backgroundColor: 'white',
    borderRadius: '12px',
    padding: '2rem',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
    marginBottom: '2rem',
  },
  imageSection: {
    flex: '0 0 400px',
  },
  receiptImage: {
    width: '100%',
    height: 'auto',
    borderRadius: '8px',
    objectFit: 'contain',
  },
  detailsSection: {
    flex: 1,
    overflow: 'auto',
    maxHeight: '600px',
  },
  detailsContainer: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
  },
  detailRow: {
    display: 'flex',
    justifyContent: 'space-between',
    padding: '0.75rem 0',
    borderBottom: '1px solid #e9ecef',
  },
  detailLabel: {
    fontWeight: '600',
    color: '#666',
  },
  detailValue: {
    color: '#333',
    fontWeight: '500',
  },
  divider: {
    height: '1px',
    backgroundColor: '#dee2e6',
    margin: '1rem 0',
  },
  itemsSection: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.75rem',
  },
  itemsTitle: {
    fontSize: '1.2rem',
    fontWeight: '600',
    color: '#333',
    margin: 0,
  },
  itemsList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem',
  },
  itemRow: {
    display: 'flex',
    justifyContent: 'space-between',
    padding: '0.5rem 0',
  },
  itemName: {
    color: '#333',
  },
  itemCost: {
    color: '#333',
    fontWeight: '500',
  },
  summarySection: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.75rem',
    marginTop: '1rem',
  },
  summaryRow: {
    display: 'flex',
    justifyContent: 'space-between',
    padding: '0.5rem 0',
  },
  summaryLabel: {
    color: '#666',
    fontWeight: '500',
  },
  summaryValue: {
    color: '#333',
    fontWeight: '500',
  },
  totalRow: {
    display: 'flex',
    justifyContent: 'space-between',
    padding: '1rem 0',
    borderTop: '2px solid #dee2e6',
    marginTop: '0.5rem',
  },
  totalLabel: {
    fontSize: '1.2rem',
    fontWeight: 'bold',
    color: '#333',
  },
  totalValue: {
    fontSize: '1.2rem',
    fontWeight: 'bold',
    color: '#007bff',
  },
  newExtractionButton: {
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

