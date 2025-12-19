# Engineering Assessment Frontend (React)

## Description

This is the frontend application for the Receipt Extractor. It provides a user-friendly interface for uploading receipt images, viewing extraction progress, and displaying extracted receipt details.

## Project Initialization

1. `cd` into `engineer-assessment-frontend/`

2. Set your node environment

   - Run `nvm install && nvm use`, or

   - Alternatively manually set your node to v18+ and npm to v10+

3. Run `npm install` to install dependencies

   Note: Ensure you have properly set your node version before this step

4. (Optional) Set up environment variables

   Create a `.env` file in the `engineer-assessment-frontend/` directory if you need to customize the API URL:

   ```
   VITE_API_URL=http://localhost:3000
   ```

   By default, the frontend will connect to `http://localhost:3000`

5. Run `npm run dev` to spin-up the frontend

   The terminal should display the port to view the frontend application in your browser (e.g. `http://localhost:5173/`).

   You can check that the frontend is running correctly by opening the provided url in your browser, where you should see the Receipt Extractor landing page.

## Features

- **Landing Page**: Upload receipt images (jpg, jpeg, png only)
- **File Preview**: Preview selected file with details before submission
- **Loading State**: Animated loading indicator during extraction
- **Results Display**: View extracted receipt details including:
  - Date
  - Currency
  - Vendor name
  - Receipt items with costs
  - Tax amount
  - Total amount
- **Error Handling**: User-friendly error messages with retry option

## Project Structure

- `src/components/` - React components
  - `LandingPage.tsx` - Initial upload interface
  - `FilePreview.tsx` - File selection preview
  - `LoadingState.tsx` - Extraction progress indicator
  - `ExtractionResults.tsx` - Results display
  - `ErrorState.tsx` - Error handling UI
- `src/App.tsx` - Main application component with state management
- `src/api.ts` - API client for backend communication
- `src/types.ts` - TypeScript type definitions

## Usage

1. Start the backend server first (see backend README)
2. Start this frontend application
3. Open the application in your browser
4. Click "Select Receipt Image" and choose a receipt image
5. Review the file preview and click "Extract Details"
6. Wait for extraction to complete
7. View the extracted details
8. Click "Extract Another Receipt" to start over

## Dependencies

- **React** - UI framework
- **Axios** - HTTP client for API calls
- **Vite** - Build tool and dev server

