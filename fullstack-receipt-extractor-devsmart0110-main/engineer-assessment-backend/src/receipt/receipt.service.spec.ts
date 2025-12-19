import { Test, TestingModule } from '@nestjs/testing';
import { BadRequestException, InternalServerErrorException } from '@nestjs/common';
import { ReceiptService } from './receipt.service';
import OpenAI from 'openai';

// Mock OpenAI
jest.mock('openai');

// Mock fs module
jest.mock('fs', () => ({
  existsSync: jest.fn(),
  mkdirSync: jest.fn(),
  writeFileSync: jest.fn(),
  readFileSync: jest.fn(),
}));

// Mock path module
jest.mock('path', () => ({
  join: jest.fn((...args) => args.join('/')),
  extname: jest.fn((filename) => {
    const ext = filename.split('.').pop();
    return ext ? `.${ext}` : '';
  }),
}));

describe('ReceiptService', () => {
  let service: ReceiptService;
  let mockOpenAI: jest.Mocked<OpenAI>;

  const mockFile: Express.Multer.File = {
    fieldname: 'file',
    originalname: 'receipt.jpg',
    encoding: '7bit',
    mimetype: 'image/jpeg',
    size: 1024,
    buffer: Buffer.from('fake-image-data'),
    destination: '',
    filename: '',
    path: '',
    stream: null as any,
  };

  const mockValidExtraction = {
    date: '2024-01-15',
    currency: 'USD',
    vendor_name: 'Test Store',
    receipt_items: [
      { item_name: 'Item 1', item_cost: 10.50 },
      { item_name: 'Item 2', item_cost: 5.25 },
    ],
    tax: 1.58,
    total: 17.33,
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ReceiptService],
    }).compile();

    service = module.get<ReceiptService>(ReceiptService);

    // Setup OpenAI mock
    mockOpenAI = {
      chat: {
        completions: {
          create: jest.fn(),
        },
      },
    } as any;

    (OpenAI as jest.MockedClass<typeof OpenAI>).mockImplementation(() => mockOpenAI);

    // Mock fs.existsSync to return true for directories
    const fs = require('fs');
    fs.existsSync.mockReturnValue(true);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('extractReceiptDetails', () => {
    it('should successfully extract receipt details from valid image', async () => {
      // Mock OpenAI response
      mockOpenAI.chat.completions.create.mockResolvedValue({
        choices: [
          {
            message: {
              content: JSON.stringify(mockValidExtraction),
            },
          },
        ],
      } as any);

      const result = await service.extractReceiptDetails(mockFile);

      expect(result).toHaveProperty('id');
      expect(result.date).toBe(mockValidExtraction.date);
      expect(result.currency).toBe(mockValidExtraction.currency);
      expect(result.vendor_name).toBe(mockValidExtraction.vendor_name);
      expect(result.receipt_items).toEqual(mockValidExtraction.receipt_items);
      expect(result.tax).toBe(mockValidExtraction.tax);
      expect(result.total).toBe(mockValidExtraction.total);
      expect(result.image_url).toContain('/uploads/');
    });

    it('should throw BadRequestException for incorrect file type', async () => {
      const invalidFile = { ...mockFile, mimetype: 'application/pdf' };

      await expect(service.extractReceiptDetails(invalidFile)).rejects.toThrow(
        BadRequestException,
      );
      await expect(service.extractReceiptDetails(invalidFile)).rejects.toThrow(
        'Invalid file type. Only .jpg, .jpeg, and .png files are allowed.',
      );
    });

    it('should throw InternalServerErrorException for empty AI response', async () => {
      mockOpenAI.chat.completions.create.mockResolvedValue({
        choices: [
          {
            message: {
              content: null,
            },
          },
        ],
      } as any);

      await expect(service.extractReceiptDetails(mockFile)).rejects.toThrow(
        InternalServerErrorException,
      );
      await expect(service.extractReceiptDetails(mockFile)).rejects.toThrow(
        'AI model returned empty response',
      );
    });

    it('should throw InternalServerErrorException for invalid/poorly-formed AI response', async () => {
      mockOpenAI.chat.completions.create.mockResolvedValue({
        choices: [
          {
            message: {
              content: 'This is not valid JSON',
            },
          },
        ],
      } as any);

      await expect(service.extractReceiptDetails(mockFile)).rejects.toThrow(
        InternalServerErrorException,
      );
      await expect(service.extractReceiptDetails(mockFile)).rejects.toThrow(
        'AI model returned invalid or poorly-formed response',
      );
    });

    it('should throw InternalServerErrorException for 500 status response from AI', async () => {
      const error = new Error('API Error');
      (error as any).status = 500;
      mockOpenAI.chat.completions.create.mockRejectedValue(error);

      await expect(service.extractReceiptDetails(mockFile)).rejects.toThrow(
        InternalServerErrorException,
      );
      await expect(service.extractReceiptDetails(mockFile)).rejects.toThrow(
        'AI service returned a 500 error',
      );
    });

    it('should handle AI response with markdown code blocks', async () => {
      const responseWithMarkdown = `\`\`\`json\n${JSON.stringify(mockValidExtraction)}\n\`\`\``;
      mockOpenAI.chat.completions.create.mockResolvedValue({
        choices: [
          {
            message: {
              content: responseWithMarkdown,
            },
          },
        ],
      } as any);

      const result = await service.extractReceiptDetails(mockFile);

      expect(result).toHaveProperty('id');
      expect(result.date).toBe(mockValidExtraction.date);
    });

    it('should validate extracted data and throw error for missing fields', async () => {
      const invalidExtraction = { ...mockValidExtraction };
      delete invalidExtraction.date;

      mockOpenAI.chat.completions.create.mockResolvedValue({
        choices: [
          {
            message: {
              content: JSON.stringify(invalidExtraction),
            },
          },
        ],
      } as any);

      await expect(service.extractReceiptDetails(mockFile)).rejects.toThrow(
        InternalServerErrorException,
      );
    });
  });
});

