import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  Req,
} from '@nestjs/common';
import { PostService } from './post.service.js';
import { CreatePostDto } from './dto/create-post.dto.js';
import { UpdatePostDto } from './dto/update-post.dto.js';
import { jwtAuthGuard } from '../Auth/guards/jwt-auth.guard.js';

@Controller('post')
export class PostController {
  constructor(private readonly postService: PostService) {}

  @UseGuards(jwtAuthGuard)
  @Post('me')
  async create(@Req() req: AuthenticatedRequest,  createPostDto: CreatePostDto) {
    const post = await this.postService.create(createPostDto, req)
  }
}
