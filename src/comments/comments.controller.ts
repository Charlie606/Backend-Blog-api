// import { Controller, Get, Post, Body, Patch, Param, Delete, Query, Req } from '@nestjs/common';
// import { CommentsService } from './comments.service';
// import { CreateCommentDto } from './dto/create-comment.dto';
// import { UpdateCommentDto } from './dto/update-comment.dto';
// import { FilterPaginationDto } from 'src/users/dto/filterPagination.dto';
// import { Public } from 'src/decorators/public';

import { Body, Controller, Delete, Get, Param, Patch, Post, Req } from "@nestjs/common";
import { CommentsService } from "./comments.service";
import { Public } from "src/decorators/public";
import { CreateCommentDto } from "./dto/create-comment.dto";
import { UpdateCommentDto } from "./dto/update-comment.dto";
import { Roles } from "src/decorators/roles.decorator";
import { Role } from "@prisma/client";

// @Controller('comments')
// export class CommentsController {
//   constructor(private readonly commentsService: CommentsService) {}


//   @Post()
//   create(@Req() req,@Param('postId') postId: string, @Body() dto: CreateCommentDto) {
//     return this.commentsService.create(req.user.userId, postId, dto);
//   }

  

//   @Get()
//   filter(@Param('postId') postid: string,  @Query() filterPaginationDto: FilterPaginationDto){
//     return this.commentsService.findAll(postid,filterPaginationDto)
//   }

//   @Get(':id')
//   findOne(@Param('id') id: string) {
//     return this.commentsService.findOne(id);
//   }

//   @Patch(':id')
//   update(@Param('id') id: string, @Body() updateCommentDto: UpdateCommentDto) {
//     return this.commentsService.update(id, updateCommentDto);
//   }

//   @Delete(':id')
//   remove(@Param('id') id: string) {
//     return this.commentsService.remove(id);
//   }
// }


@Controller('comments')
export class CommentsController{
  constructor(private readonly commentsService: CommentsService){}

  @Public()
  @Get('post/:postId')
  findByPost(@Param('postId') postId: string){
    return this.commentsService.findByPost(postId)
  }

  @Post(':postId')
  create(@Req() req, @Param('postId') postId: string, @Body() dto: CreateCommentDto){
    return this.commentsService.create(req.user.userId, postId, dto)
  }

  @Patch(':id')
  update(@Req() req, @Param('id') id: string, @Body() dto: UpdateCommentDto){
    return this.commentsService.update(req.user.userId, id, dto)
  }

  @Delete(':id')
  remove(@Req() req, @Param('id') id: string){
    return this.commentsService.remove(req.user.userId, id)
  }

  //Force remove(Admin olny)
  @Roles(Role.ADMIN)
  @Delete(':id/force')
  forceRemove(@Param('id') id: string){
    return this.commentsService.forceRemove(id)
  }
}
