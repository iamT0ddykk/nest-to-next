import { BadRequestException, Injectable, Logger } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { CreatePostDto } from './dto/create-post.dto.js';
import { User } from '../user/entities/user.entity.js';
import { Post } from './entities/post.entity.js';
import { createSlugFromText } from '../common/utils/create-slug-from-text.js';
import { NotFoundError } from 'rxjs';
import { UpdatePostDto } from './dto/update-post.dto.js';

@Injectable()
export class PostService {
  private readonly logger = new Logger('a');

  constructor(
    @InjectRepository(Post)
    private readonly postRepository: Repository<Post>,
  ) {}

  async findOne(postData: Partial<Post>) {
    const post = await this.postRepository.findOne({
      relations: { author: true },
      where: postData,
    });

    return post;
  }

  async findOneOrFail(postData: Partial<Post>) {
    const post = await this.findOne(postData);

    if (!post) {
      throw new NotFoundError('O post nao existe');
    }

    return post;
  }

  async findOneOwned(postData: Partial<Post>, author: User) {
    const post = await this.postRepository.findOne({
      relations: { author: true },
      where: {
        ...postData,
        author: { id: author.id },
      },
    });

    return post;
  }

  async findOneOwnedOrFail(postData: Partial<Post>, author: User) {
    const post = await this.findOneOwned(postData, author);

    if (!post) {
      throw new NotFoundError('O post nao existe');
    }

    return post;
  }

  async findAllOwned(author: User) {
    const posts = this.postRepository.find({
      where: { author: { id: author.id } },
      order: {
        createdAt: 'DESC', //mais novo vem em cima
      },
      relations: { author: true },
    });

    return posts;
  }

  async deleteAllOwned(author: User) {
    const posts = this.postRepository.delete({
      author: { id: author.id },
    });

    return posts;
  }
  async create(dto: CreatePostDto, author: User) {
    const post = this.postRepository.create({
      slug: createSlugFromText(dto.title),
      title: dto.title,
      excerpt: dto.excerpt,
      content: dto.content,
      coverImageUrl: dto.coverImageUrl,
      author,
    });

    const created = await this.postRepository
      .save(post)
      .catch((err: unknown) => {
        if (err instanceof Error) {
          this.logger.error('Erro ao criar post', err.stack);
        }

        throw new BadRequestException('erro ao criar post');
      });

    return created;
  }

  async update(postData: Partial<Post>, dto: UpdatePostDto, author: User) {
    if (Object.keys(dto).length === 0) {
      throw new BadRequestException('voce nao mandou nada para ser atualizado');
    }

    const post = await this.findOneOwnedOrFail(postData, author);

    post.title = dto.title ?? post.title;
    post.content = dto.content ?? post.content;
    post.excerpt = dto.excerpt ?? post.excerpt;
    post.coverImageUrl = dto.coverImageUrl ?? post.coverImageUrl;
    post.published = dto.published ?? post.published;

    return this.postRepository.save(post);
  }

  async remove(postData: Partial<Post>, author: User) {
    const post = await this.findOneOrFail(postData);

    await this.postRepository.delete({
      ...postData,
      author: author,
    });

    return post;
  }

  async findAll(postData: Partial<Post>) {
    const posts = this.postRepository.find({
      where: postData,
      order: {
        createdAt: 'DESC', //mais novo vem em cima
      },
      relations: { author: true },
    });

    return posts;
  }
}
