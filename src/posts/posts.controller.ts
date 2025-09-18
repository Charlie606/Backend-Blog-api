import { Controller, Get, Post, Body, Patch, Param, Delete, Query, Req } from '@nestjs/common';
import { PostsService } from './posts.service';
import { CreatePostDto } from './dto/create-post.dto';
import { UpdatePostDto } from './dto/update-post.dto';
import { FilterPaginationDto } from 'src/users/dto/filterPagination.dto';
import { Public } from 'src/decorators/public';
import { Roles } from 'src/decorators/roles.decorator';
import { Role } from '@prisma/client';

@Controller('posts')
export class PostsController {
  constructor(private readonly postsService: PostsService) {}


  @Post()
  create(@Req() req, @Body() createPostDto: CreatePostDto) {
    return this.postsService.create(req.user.id, createPostDto);
  }

  @Public()
  @Get()
  findALl(@Query() filterPaginationDto: FilterPaginationDto){
    return this.postsService.findAll(filterPaginationDto)
  }

  @Public()
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.postsService.findOne(id);
  }

  @Patch(':id')
  update(@Req() req, @Param('id') id: string, @Body() updatePostDto: UpdatePostDto) {
    return this.postsService.update(id, updatePostDto);
  }

  @Delete(':id')
  remove(@Req() req, @Param('id') id: string) {
    return this.postsService.remove(req.user.id, id);
  }

  @Roles(Role.ADMIN)
  @Delete(':id/force')
  forceRemove(@Param('id') id: string){
    return this.postsService.forceRemove(id)
  }
}
