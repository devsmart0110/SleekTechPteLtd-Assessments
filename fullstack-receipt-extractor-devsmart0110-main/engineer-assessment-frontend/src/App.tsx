import { useState } from 'react';
import LandingPage from './components/LandingPage';
import FilePreview from './components/FilePreview';
import LoadingState from './components/LoadingState';
import ExtractionResults from './components/ExtractionResults';
import ErrorState from './components/ErrorState';
import { extractReceiptDetails } from './api';
import { AppState, ReceiptExtraction } from './types';

function App() {
  const [state, setState] = useState<AppState>('landing');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [extraction, setExtraction] = useState<ReceiptExtraction | null>(null);
  const [error, setError] = useState<string>('');

  const handleFileSelect = (file: File) => {
    setSelectedFile(file);
    setState('preview');
    setError('');
  };

  const handleCancel = () => {
    setSelectedFile(null);
    setState('landing');
    setError('');
  };

  const handleSubmit = async () => {
    if (!selectedFile) return;

    setState('loading');
    setError('');

    try {
      const result = await extractReceiptDetails(selectedFile);
      setExtraction(result);
      setState('results');
    } catch (err: any) {
      const errorMessage =
        err.response?.data?.message ||
        err.message ||
        'An error occurred while extracting receipt details. Please try again.';
      setError(errorMessage);
      setState('error');
    }
  };

  const handleNewExtraction = () => {
    setSelectedFile(null);
    setExtraction(null);
    setError('');
    setState('landing');
  };

  const handleRetry = () => {
    setError('');
    setState('landing');
  };

  return (
    <>
      {state === 'landing' && <LandingPage onFileSelect={handleFileSelect} />}
      {state === 'preview' && selectedFile && (
        <FilePreview
          file={selectedFile}
          onCancel={handleCancel}
          onSubmit={handleSubmit}
        />
      )}
      {state === 'loading' && <LoadingState />}
      {state === 'results' && extraction && (
        <ExtractionResults
          extraction={extraction}
          onNewExtraction={handleNewExtraction}
        />
      )}
      {state === 'error' && (
        <ErrorState error={error} onRetry={handleRetry} />
      )}
    </>
  );
}

export default App;
