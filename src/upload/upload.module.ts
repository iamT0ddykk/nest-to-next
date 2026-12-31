import { Module } from '@nestjs/common';
import { MulterModule } from '@nestjs/platform-express';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

@Module({
  imports: [
    MulterModule.register({
      dest: resolve(__dirname, '..', '..', 'uploads'),
    }),
  ],
})
export class UploadModule {}
