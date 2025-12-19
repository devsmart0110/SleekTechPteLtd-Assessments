import { Injectable, BadRequestException, InternalServerErrorException } from '@nestjs/common';
import { v4 as uuidv4 } from 'uuid';
import * as fs from 'fs';
import * as path from 'path';
import OpenAI from 'openai';
import { ReceiptExtraction, AIExtractionResponse } from './receipt.interface';

@Injectable()
export class ReceiptService {
  private readonly openai: OpenAI;
  private readonly uploadsDir: string;
  private readonly dataDir: string;

  constructor() {
    this.openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY || '',
    });

    // Create directories for storing uploads and data
    this.uploadsDir = path.join(process.cwd(), 'uploads');
    this.dataDir = path.join(process.cwd(), 'data');

    // Ensure directories exist
    if (!fs.existsSync(this.uploadsDir)) {
      fs.mkdirSync(this.uploadsDir, { recursive: true });
    }
    if (!fs.existsSync(this.dataDir)) {
      fs.mkdirSync(this.dataDir, { recursive: true });
    }
  }

  async extractReceiptDetails(file: Express.Multer.File): Promise<ReceiptExtraction> {
    // Validate file type
    const allowedMimeTypes = ['image/jpeg', 'image/jpg', 'image/png'];
    if (!allowedMimeTypes.includes(file.mimetype)) {
      throw new BadRequestException(
        'Invalid file type. Only .jpg, .jpeg, and .png files are allowed.',
      );
    }

    try {
      // Save the uploaded file
      const fileId = uuidv4();
      const fileExtension = path.extname(file.originalname);
      const fileName = `${fileId}${fileExtension}`;
      const filePath = path.join(this.uploadsDir, fileName);

      fs.writeFileSync(filePath, file.buffer);

      // Prepare image for OpenAI (base64)
      const base64Image = file.buffer.toString('base64');
      const dataUrl = `data:${file.mimetype};base64,${base64Image}`;

      // Extract receipt details using OpenAI
      const extractionPrompt = `Extract the following information from this receipt image and return it as a JSON object:
- date: The date of the receipt (format: YYYY-MM-DD or as close as possible)
- currency: The 3-character currency code (e.g., USD, SGD, EUR)
- vendor_name: The name of the vendor/store
- receipt_items: An array of objects, each with "item_name" and "item_cost" (as a number)
- tax: The GST/tax amount as a number (if not found, use 0)
- total: The total amount as a number

Return ONLY valid JSON, no additional text.`;

      const response = await this.openai.chat.completions.create({
        model: 'gpt-4o',
        messages: [
          {
            role: 'user',
            content: [
              { type: 'text', text: extractionPrompt },
              {
                type: 'image_url',
                image_url: {
                  url: dataUrl,
                },
              },
            ],
          },
        ],
        max_tokens: 1000,
      });

      // Parse and validate AI response
      const content = response.choices[0]?.message?.content;
      if (!content) {
        throw new InternalServerErrorException('AI model returned empty response');
      }

      let aiExtraction: AIExtractionResponse;
      try {
        // Try to extract JSON from the response (it might have markdown code blocks)
        const jsonMatch = content.match(/\{[\s\S]*\}/);
        const jsonString = jsonMatch ? jsonMatch[0] : content;
        aiExtraction = JSON.parse(jsonString);
      } catch (error) {
        throw new InternalServerErrorException(
          'AI model returned invalid or poorly-formed response',
        );
      }

      // Validate extracted data
      this.validateExtraction(aiExtraction);

      // Create the extraction record
      const extraction: ReceiptExtraction = {
        id: fileId,
        date: aiExtraction.date,
        currency: aiExtraction.currency,
        vendor_name: aiExtraction.vendor_name,
        receipt_items: aiExtraction.receipt_items,
        tax: aiExtraction.tax,
        total: aiExtraction.total,
        image_url: `/uploads/${fileName}`,
      };

      // Save extraction to file system (JSON file)
      const dataFilePath = path.join(this.dataDir, `${fileId}.json`);
      fs.writeFileSync(dataFilePath, JSON.stringify(extraction, null, 2));

      return extraction;
    } catch (error) {
      // Handle OpenAI API errors
      if (error instanceof BadRequestException || error instanceof InternalServerErrorException) {
        throw error;
      }

      // Check for specific OpenAI API error status codes
      const errorStatus = (error as any)?.status || (error as any)?.response?.status;
      const errorMessage = (error as any)?.message || (error as any)?.response?.data?.message || '';

      // Handle 403 Forbidden (geographic restrictions, API key issues, etc.)
      if (errorStatus === 403) {
        if (errorMessage.includes('Country, region, or territory not supported')) {
          throw new InternalServerErrorException(
            'OpenAI API is not available in your region. Please use a VPN or contact OpenAI support for access.',
          );
        }
        throw new InternalServerErrorException(
          `OpenAI API access denied (403). Please check your API key and account status. ${errorMessage}`,
        );
      }

      // Handle 401 Unauthorized (invalid API key)
      if (errorStatus === 401) {
        throw new InternalServerErrorException(
          'Invalid OpenAI API key. Please check your OPENAI_API_KEY environment variable.',
        );
      }

      // Handle 429 Rate Limit
      if (errorStatus === 429) {
        throw new InternalServerErrorException(
          'OpenAI API rate limit exceeded. Please try again later.',
        );
      }

      // Check if it's an OpenAI API error with 500 status
      if (errorStatus === 500) {
        throw new InternalServerErrorException('AI service returned a 500 error');
      }

      throw new InternalServerErrorException(
        `Failed to extract receipt details: ${errorMessage || error.message || 'Unknown error'}`,
      );
    }
  }

  private validateExtraction(extraction: any): void {
    if (!extraction.date || typeof extraction.date !== 'string') {
      throw new InternalServerErrorException('Invalid extraction: missing or invalid date');
    }
    if (!extraction.currency || typeof extraction.currency !== 'string' || extraction.currency.length !== 3) {
      throw new InternalServerErrorException('Invalid extraction: missing or invalid currency');
    }
    if (!extraction.vendor_name || typeof extraction.vendor_name !== 'string') {
      throw new InternalServerErrorException('Invalid extraction: missing or invalid vendor_name');
    }
    if (!Array.isArray(extraction.receipt_items)) {
      throw new InternalServerErrorException('Invalid extraction: receipt_items must be an array');
    }
    for (const item of extraction.receipt_items) {
      if (!item.item_name || typeof item.item_name !== 'string') {
        throw new InternalServerErrorException('Invalid extraction: receipt item missing item_name');
      }
      if (typeof item.item_cost !== 'number') {
        throw new InternalServerErrorException('Invalid extraction: receipt item missing or invalid item_cost');
      }
    }
    if (typeof extraction.tax !== 'number') {
      throw new InternalServerErrorException('Invalid extraction: missing or invalid tax');
    }
    if (typeof extraction.total !== 'number') {
      throw new InternalServerErrorException('Invalid extraction: missing or invalid total');
    }
  }

  getExtractionById(id: string): ReceiptExtraction | null {
    const dataFilePath = path.join(this.dataDir, `${id}.json`);
    if (!fs.existsSync(dataFilePath)) {
      return null;
    }
    const data = fs.readFileSync(dataFilePath, 'utf-8');
    return JSON.parse(data);
  }
}

