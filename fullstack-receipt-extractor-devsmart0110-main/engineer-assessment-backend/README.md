# Engineering Assessment Backend (NestJS)

## Description

This is the backend service for the Receipt Extractor application. It provides an API endpoint that accepts receipt images and uses OpenAI's GPT-4 Vision model to extract key details from the receipts.

## Project Initialization

1. `cd` into `engineer-assessment-backend/`

2. Set your node environment

   - Run `nvm install && nvm use`, or

   - Alternatively manually set your node to v18+ and npm to v10+

3. Run `npm install` to install dependencies

   Note: Ensure you have properly set your node version before this step

4. Set up environment variables

   Create a `.env` file in the `engineer-assessment-backend/` directory with the following:

   ```
   OPENAI_API_KEY=your_openai_api_key_here
   PORT=3000
   ```

   **Important**: You need to obtain an OpenAI API key from https://platform.openai.com/api-keys

5. Run `npm run start:dev` or `npm run start:debug` to spin-up the backend

   Your backend server should be running on `localhost:3000`, unless a different port is defined in `process.env.PORT`.

   You can check that the server is running correctly by trying the base endpoint `GET http://localhost:3000`, which should return the text "Hello World!"

## API Endpoints

### POST /extract-receipt-details

Extracts receipt details from an uploaded image.

**Request:**
- Method: POST
- Content-Type: multipart/form-data
- Body: Form data with a `file` field containing the receipt image (jpg, jpeg, or png)

**Response:**
```json
{
  "id": "uuid",
  "date": "2024-01-15",
  "currency": "USD",
  "vendor_name": "Store Name",
  "receipt_items": [
    {
      "item_name": "Item 1",
      "item_cost": 10.50
    }
  ],
  "tax": 1.58,
  "total": 17.33,
  "image_url": "/uploads/uuid.jpg"
}
```

## Project Structure

- `src/receipt/` - Receipt extraction module
  - `receipt.controller.ts` - API controller
  - `receipt.service.ts` - Business logic for extraction
  - `receipt.interface.ts` - TypeScript interfaces
  - `receipt.service.spec.ts` - Unit tests
- `src/app.module.ts` - Main application module
- `src/main.ts` - Application entry point

## Storage

- Uploaded images are stored in the `uploads/` directory
- Extraction data is stored as JSON files in the `data/` directory
- Both directories are created automatically on first run

## Testing

Run unit tests with:
```bash
npm test
```

Run tests with coverage:
```bash
npm run test:cov
```

## Dependencies

- **NestJS** - Node.js framework
- **OpenAI** - AI model for receipt extraction
- **Multer** - File upload handling
- **UUID** - Unique ID generation
