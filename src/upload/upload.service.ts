import { BadRequestException, Injectable } from '@nestjs/common';
import { fileTypeFromBuffer } from 'file-type';
import { existsSync, mkdirSync, writeFileSync } from 'fs';
import { resolve } from 'path';
import { NotFoundError } from 'rxjs';
import { generateRandomSfx } from '../common/utils/generate-random-sfx.js';

@Injectable()
export class UploadService {
  async handleUpload(file: Express.Multer.File) {
    if (!file) {
      throw new NotFoundError('arquivo nao enviado');
    }

    const maxSize = 900 * 1024;

    if (file.size > maxSize) {
      throw new BadRequestException('imagem muito grande');
    }

    const fileBuffer = await fileTypeFromBuffer(file.buffer);

    if (
      !fileBuffer ||
      !['image/png', 'image/webp', 'image/jpeg', 'image/gif'].includes(
        fileBuffer.mime,
      )
    ) {
      throw new BadRequestException('tipo nao reconhecido ou nao permitido');
    }

    const today = new Date().toISOString().split('T')[0];
    const uploadPath = resolve(__dirname, '..', '..', 'uploads', today);

    if (!existsSync(uploadPath)) {
      mkdirSync(uploadPath, { recursive: true });
    }

    const uniqueSuffix = `${Date.now()}-${generateRandomSfx()}`;
    const fileExtension = fileBuffer.ext;
    const fileName = `${uniqueSuffix}.${fileExtension}`;
    const fileFullPath = resolve(uploadPath, fileName);

    // Salvar o buffer no disco
    writeFileSync(fileFullPath, file.buffer);

    return {
      url: `/uploads/${today}/${fileName}`,
    };
  }
}
