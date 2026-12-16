import {
  Controller,
  Post,
  Body,
  UseGuards,
  Req,
  Get,
  Param,
  ParseUUIDPipe,
  ParseIntPipe,
  Delete,
} from '@nestjs/common';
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

  @UseGuards(jwtAuthGuard)
  @Get('me/:id')
  async findOneOwned(
    @Req() req: AuthenticatedRequest,
    @Param('id', ParseIntPipe) id: string,
  ) {
    const post = await this.postService.findOneOwnedOrFail({ id }, req.user);
    return new PostResponseDto(post);
  }

  @UseGuards(jwtAuthGuard)
  @Get('me')
  async findAllOwned(@Req() req: AuthenticatedRequest) {
    const posts = await this.postService.findAllOwned(req.user);
    return posts;
  }

  @UseGuards(jwtAuthGuard)
  @Delete('me')
  async deleteAllOwned(@Req() req: AuthenticatedRequest) {
    const posts = await this.postService.deleteAllOwned(req.user);
  }
}
