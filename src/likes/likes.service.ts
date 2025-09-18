// import { BadRequestException, Injectable } from '@nestjs/common';
// import { CreateLikeDto } from './dto/create-like.dto';
// import { UpdateLikeDto } from './dto/update-like.dto';
// import { PrismaService } from 'src/prisma/prisma.service';

import { ConflictException, Injectable, NotFoundException } from "@nestjs/common";
import { PrismaService } from "src/prisma/prisma.service";
import { CreateLikeDto } from "./dto/create-like.dto";

// @Injectable()
// export class LikesService {
//   constructor(private readonly prisma: PrismaService){}


//   async create(createLikeDto: CreateLikeDto) {
//     const like = await this.prisma.like.create({
//       data: createLikeDto
//     })
//     return like
//   }

//   async findAll() {
//     return await this.prisma.like.findMany();
//   }

//   async findOne(id: string) {
//    const like = await this.prisma.like.findUnique({
//     where: {id}
//    });
//    if(!like) throw new BadRequestException('Like not found')

//     return like
//   }

//   async update(id: string, updateLikeDto: UpdateLikeDto) {
//     const updateLike = await this.prisma.like.findUnique({
//       where: {id}
//     })
//     if(!updateLike) throw new BadRequestException('Like not found')

//       return this.prisma.like.update({
//         where: {id},
//         data: {...updateLikeDto}
//       })
//   }

//   async remove(id: string) {
//     await this.findOne(id)
//     return this.prisma.like.delete({
//       where: {id}
//     });
//   }
// }


@Injectable()
export class LikesService{
  constructor(private readonly prisma: PrismaService) {}

  //Like a post
  async like(authorId: string, postId: string, dto: CreateLikeDto){
    //check if post exists
    const post = await this.prisma.post.findUnique({
      where: {id: postId}
    })

    if(!post) throw new NotFoundException('post not found')

    //check if already like
    const existingLike = await this.prisma.like.findUnique({
      where: {
        postId_authorId: { authorId, postId}
      }
    })

    if(existingLike) throw new ConflictException('You already liked this post')

    return this.prisma.like.create({
    data: dto
    })
  }

  //Unlike a post
  async unlike(userId: string, postId: string){
    const existingLike = await this.prisma.like.findUnique({
      where: {
        postId_authorId: { postId, authorId: userId}
      }
    });

    if(!existingLike){
      throw new NotFoundException('You have not liked this post')
    }

    return this.prisma.like.delete({
      where: {
        postId_authorId: {authorId: userId, postId}
      }
    })
  }

  async countLikes(postId: string){
    const count = await this.prisma.like.count({
      where: {postId}
    })
    return {postId, likes: count}
  }
}