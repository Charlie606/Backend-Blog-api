// import { BadRequestException, Injectable } from '@nestjs/common';
// import { CreateCommentDto } from './dto/create-comment.dto';
// import { UpdateCommentDto } from './dto/update-comment.dto';
// import { PrismaService } from 'src/prisma/prisma.service';
// import { FilterPaginationDto } from 'src/users/dto/filterPagination.dto';

import { ForbiddenException, Injectable, NotFoundException } from "@nestjs/common";
import { PrismaService } from "src/prisma/prisma.service";
import { CreateCommentDto } from "./dto/create-comment.dto";
import { UpdateCommentDto } from "./dto/update-comment.dto";

// @Injectable()
// export class CommentsService {
//   constructor(private readonly prisma: PrismaService){}


//   async create(createCommentDto: CreateCommentDto) {
//     const comment = await this.prisma.comment.create({
//       data: createCommentDto
//     });

//     return comment;
//   }

  

//   async findAll(filterPaginationDto: FilterPaginationDto){
//     const {page, limit, search} = filterPaginationDto
//     if(!search){
//       return this.prisma.comment.findMany()
//     }

//     const skip = (page - 1) * limit

//     const where = search ? {
//       OR: [
//         {
//           content: {
//             contains: search,
//             mode: 'insensitive' as const
//           }
//         }
//       ]
//     }: {}

//     const [data, total ] = await Promise.all([
//       this.prisma.comment.findMany({
//         where,
//         skip,
//         take: limit,
//         orderBy: {createdAt: 'desc'}
//       }),
//       this.prisma.comment.count({ where })
//     ])

//     return {
//       data,
//       meta: {
//         page,
//         total,
//         lastPage: Math.ceil( total / limit)
//       }
//     }
//   }

//   async findOne(id: string) {
//     const findCommentById = await this.prisma.comment.findUnique({
//       where: {id}
//     });
//     if(!findCommentById) throw new BadRequestException('Comment not found')

//       return findCommentById
//   }

//   async update(id: string, updateCommentDto: UpdateCommentDto) {
//     const updateComment = await this.prisma.comment.findFirst({
//       where: {id}
//     });
//     if(!updateComment) throw new BadRequestException('Comment not found')

//       return this.prisma.comment.update({
//         where: {id},
//         data: {...updateCommentDto}
//       })
//   }

//   async remove(id: string) {
//     await this.findOne(id)

//     return this.prisma.comment.delete({
//       where: {id}
//     })
//   }
// }


@Injectable()
export class CommentsService{
  constructor(private readonly prisma: PrismaService) {}

  //get all comments from post(public)
  async findByPost(postId: string){
    return this.prisma.comment.findMany({
      where: {postId},
      include: {
        author: { select: { id: true, name: true, email: true}}
      }
    })
  }

  //create a comment(authenticated)
  async create(userId: string, postId: string, createCommentDto: CreateCommentDto){
    return this.prisma.comment.create({
       data: { 
        content: createCommentDto.content,
        postId,
        authorId: userId
      }
      
    })
  }

  async update(userId: string, commentId: string, dto: UpdateCommentDto){
    const comment = await this.prisma.comment.findUnique({
      where: {id: commentId},
    })

    if(!comment) throw new NotFoundException('Comment not found')
      if(comment.authorId !== userId) throw new ForbiddenException('You cannot update this comment')

      return this.prisma.comment.update({
        where: {id: commentId},
        data: {
          content: dto.content
        }
      })
  }

  async remove(userId: string, commentId: string){
    const comment = await this.prisma.comment.findUnique({
      where: {id: commentId}
    })

    if(!comment) throw new NotFoundException('Comment not found')
    
    if(comment.authorId !== userId) throw new ForbiddenException('You cannot delete this post')

      return this.prisma.comment.delete({
        where: {id: commentId}
      })
  }

  // force remove a comment(ADMIN only)
  async forceRemove(commentId: string){
    const comment = await this.prisma.comment.findUnique({
      where: {id: commentId}
    })

    if(!comment) throw new NotFoundException('Comment not found')

      return this.prisma.comment.delete({
        where: {id: commentId}
      })
  }
}
