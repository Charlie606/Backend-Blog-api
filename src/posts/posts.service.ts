import { BadRequestException, ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { CreatePostDto } from './dto/create-post.dto';
import { UpdatePostDto } from './dto/update-post.dto';
import { PrismaService } from 'src/prisma/prisma.service';
import { FilterPaginationDto } from 'src/users/dto/filterPagination.dto';


@Injectable()
export class PostsService {
  constructor(private readonly prisma: PrismaService){}


  async create(userId: string, createPostDto: CreatePostDto) {
    let post = await this.prisma.post.create({
      data: {
        ...createPostDto,
        authorId: userId
      }
    }) 
    return post;
  }

  

  async findAll(filterPaginationDto: FilterPaginationDto){
    const {page, limit, search} = filterPaginationDto

    const skip = (page - 1) * limit

    const where = search ? {
      OR:[
        {
          title: {
            contains: search,
            mode: 'insensitive' as const
          }
        },
        {
          content: {
            contains: search,
            mode: 'insensitive' as const
          }
        }
      ]
    }: {}

    const [data, total] = await Promise.all([
      this.prisma.post.findMany({
        where,
        skip,
        take: limit,
        orderBy: {createdAt: 'desc'},
        include: {
          comments: true,
          likes: true,
        }

      }),
      this.prisma.post.count({ where })
    ])

    return {
      data,
      meta: {
        total,
        page,
        lastPage: Math.ceil(total / limit)
      }
    }
  }

  async findOne(id: string) {
    const findPost = await this.prisma.post.findUnique({
      where: {id}
    })
    if(!findPost) throw new BadRequestException('Post not found')

      return findPost
  }

  async update(id: string, updatePostDto: UpdatePostDto) {
    return this.prisma.post.update({
      where: {id},
      data: {...updatePostDto}
    })
  }

  async remove(userId: string, id: string) {
    const post = await this.prisma.post.findUnique({
      where: {id}
    })
    if(!post) throw new NotFoundException('post not found')
    
    if(post.authorId !== userId) throw new ForbiddenException('Not allowed')

    return this.prisma.post.delete({
      where: {id}
    })
  }

  async forceRemove(postId: string){
    const post = await this.prisma.post.findUnique({
      where: {id: postId}
    })
    if(!post)throw new NotFoundException('Post not found')

    return this.prisma.post.delete({where: {id: postId}})
  }
}
