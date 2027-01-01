import { Module } from '@nestjs/common';
import { createObserveModule } from '@nestjs/observe';
import { AuthModule } from './Auth/auth.module.js';
import { UserModule } from './user/user.module.js';
import { PostModule } from './post/post.module.js';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { commonModule } from './common/pipes/common.module.js';
import { User } from './user/entities/user.entity.js';
import { Post } from './post/entities/post.entity.js';
import { UploadController } from './upload/upload.controller.js';
import { UploadModule } from './upload/upload.module.js';
import { UploadService } from './upload/upload.service.js';
import { ServeStaticModule } from '@nestjs/serve-static';
import { resolve } from 'node:path';

export const { ObserveModule, ObserveInstrument } = createObserveModule();

@Module({
  imports: [
    commonModule,
    AuthModule,
    ObserveModule.forRoot({
      appKey: 'YOUR_APP_KEY',
      appSecret: 'YOUR_APP_SECRET',
      serviceId: 'nest-to-next',
    }),
    UserModule,
    PostModule,
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    UploadModule,
    ServeStaticModule.forRoot({
      rootPath: resolve(process.cwd(), 'uploads'),
      serveRoot: '/uploads',
    }),

    TypeOrmModule.forRoot({
      type: 'better-sqlite3',
      database: './db.sqlite',
      synchronize: true,
      //autoLoadEntities: true,
      entities: [User, Post],
    }),
  ],
  controllers: [UploadController],
  providers: [UploadService],
})
export class AppModule {}
