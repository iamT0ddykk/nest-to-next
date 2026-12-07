import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { User } from '../../user/entities/user.entity.js';

@Entity()
export class Post {
  @PrimaryGeneratedColumn()
  id: string;

  @Column()
  title: string;

  @Column('text')
  content: string;
 
  @Column()
  excerpt: string;

  @Column({ unique: true })
  slug: string;

  @Column({ nullable: true })
  coverImageUrl: string;

  @Column({ default: false })
  published: boolean;

  @Column()
  createdAt: Date;

  @Column()
  updatedAt: Date;
  
  @ManyToOne(()=> User)
  author : User 
}
