# Quick Start Guide

## Prerequisites
- Node.js v18+ and npm v10+
- OpenAI API key (get one from https://platform.openai.com/api-keys)

## Step-by-Step Instructions

### 1. Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd engineer-assessment-backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file in the `engineer-assessment-backend/` directory:
   ```
   OPENAI_API_KEY=your_openai_api_key_here
   PORT=3000
   ```
   
   **Important**: Replace `your_openai_api_key_here` with your actual OpenAI API key.

4. Start the backend server:
   ```bash
   npm run start:dev
   ```

   The backend should now be running on `http://localhost:3000`
   
   You can verify it's working by visiting `http://localhost:3000` in your browser - it should show "Hello World!"

### 2. Frontend Setup

1. Open a **new terminal window** (keep the backend running)

2. Navigate to the frontend directory:
   ```bash
   cd engineer-assessment-frontend
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

4. (Optional) Create a `.env` file if you need to change the API URL:
   ```
   VITE_API_URL=http://localhost:3000
   ```
   
   By default, it connects to `http://localhost:3000`

5. Start the frontend development server:
   ```bash
   npm run dev
   ```

   The terminal will show a URL like `http://localhost:5173/` - open this in your browser.

### 3. Using the Application

1. You should see the "Receipt Extractor" landing page
2. Click "Select Receipt Image" and choose a receipt image (jpg, jpeg, or png)
3. Review the file preview
4. Click "Extract Details" to process the receipt
5. Wait for the extraction to complete
6. View the extracted details
7. Click "Extract Another Receipt" to start over

## Testing

### Backend Tests
```bash
cd engineer-assessment-backend
npm test
```

### Test with Coverage
```bash
cd engineer-assessment-backend
npm run test:cov
```

## Troubleshooting

### Backend won't start
- Make sure you have Node.js v18+ installed
- Check that the `.env` file exists and has a valid `OPENAI_API_KEY`
- Ensure port 3000 is not already in use

### Frontend can't connect to backend
- Make sure the backend is running on `http://localhost:3000`
- Check that CORS is enabled (it should be by default)
- Verify the `VITE_API_URL` in frontend `.env` matches your backend URL

### OpenAI API errors

**403 "Country, region, or territory not supported"**
- This means OpenAI API is not available in your geographic location
- **Solutions:**
  1. Use a VPN to connect from a supported region (e.g., US, UK, Canada, EU countries)
  2. Contact OpenAI support to request access for your region
  3. Consider using an alternative AI service that supports your region
- **Note:** The error message has been improved to provide clearer guidance

**Other common errors:**
- **401 Unauthorized**: Verify your API key is correct in the `.env` file
- **429 Rate Limit**: You've exceeded API rate limits, wait and try again
- **500 Server Error**: OpenAI service issue, try again later
- Check that you have credits/quota available in your OpenAI account
- Ensure the API key has access to GPT-4 Vision model

## Sample Receipts

You can test with the sample receipts in the `sample-receipts/` directory:
- 1.jpg
- 2.png
- 3.jpeg
- 4.png
- 5.jpg
- 6.jpg
- 7.png
- 8.webp (Note: .webp files are not supported - use .jpg, .jpeg, or .png)

