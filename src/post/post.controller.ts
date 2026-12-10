import { Controller, Post, Body, UseGuards, Req } from '@nestjs/common';
import { PostService } from './post.service.js';
import { CreatePostDto } from './dto/create-post.dto.js';
import { jwtAuthGuard } from '../Auth/guards/jwt-auth.guard.js';
import { AuthenticatedRequest } from '../Auth/types/authenticated-request.js';
import { PostResponseDto } from './dto/post-response.dto.js';

@Controller('post')
export class PostController {
  constructor(private readonly postService: PostService) {}

  @UseGuards(jwtAuthGuard)
  @Post('me')
  async create(
    @Req() req: AuthenticatedRequest,
    @Body() createPostDto: CreatePostDto,
  ) {
    const post = await this.postService.create(createPostDto, req.user);
    return new PostResponseDto(post);
  }
}
