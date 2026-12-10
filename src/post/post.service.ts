import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { CreatePostDto } from './dto/create-post.dto.js';
<<<<<<< HEAD
import { User } from '../user/entities/user.entity.js';
import { Post } from './entities/post.entity.js';
=======
import { Repository } from 'typeorm';
import { Post } from './entities/post.entity.js';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from '../user/entities/user.entity.js';
>>>>>>> b2a09f9d50f8d92dd33c327879ca6a118ca2d571

@Injectable()
export class PostService {
  constructor(
    @InjectRepository(Post)
    private readonly postRepository: Repository<Post>,
  ) {}

<<<<<<< HEAD
  async create(dto: CreatePostDto, author: User) {
    const post = this.postRepository.create({
      slug: 'asdflbcvcvcvc-' + Math.random().toString(36).substring(2, 8),
      title: dto.title,
      excerpt: dto.excerpt,
      content: dto.content,
      createdAt: Date.now(),
      updatedAt: Date.now(),
      author,
    });

    const created = await this.postRepository.save(post);

    return created;
=======
  async create(dto : CreatePostDto, user : User) {
    const post = await this.postRepository()
>>>>>>> b2a09f9d50f8d92dd33c327879ca6a118ca2d571
  }
}
