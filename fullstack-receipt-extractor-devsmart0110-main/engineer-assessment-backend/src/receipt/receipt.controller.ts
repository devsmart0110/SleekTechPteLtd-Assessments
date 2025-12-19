import {
  Controller,
  Post,
  UseInterceptors,
  UploadedFile,
  BadRequestException,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { ReceiptService } from './receipt.service';
import { ReceiptExtraction } from './receipt.interface';

@Controller('extract-receipt-details')
export class ReceiptController {
  constructor(private readonly receiptService: ReceiptService) {}

  @Post()
  @UseInterceptors(FileInterceptor('file'))
  async extractReceiptDetails(
    @UploadedFile() file: Express.Multer.File,
  ): Promise<ReceiptExtraction> {
    if (!file) {
      throw new BadRequestException('No file provided');
    }

    return this.receiptService.extractReceiptDetails(file);
  }
}

