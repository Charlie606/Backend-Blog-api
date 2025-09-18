// import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
// import { LikesService } from './likes.service';
// import { CreateLikeDto } from './dto/create-like.dto';
// import { UpdateLikeDto } from './dto/update-like.dto';

import { Controller, Delete, Get, Param, Post, Req } from "@nestjs/common";
import { LikesService } from "./likes.service";
import { CreateLikeDto } from "./dto/create-like.dto";
import { Public } from "src/decorators/public";

// @Controller('likes')
// export class LikesController {
//   constructor(private readonly likesService: LikesService) {}

//   @Post()
//   create(@Body() createLikeDto: CreateLikeDto) {
//     return this.likesService.create(createLikeDto);
//   }

//   @Get()
//   findAll() {
//     return this.likesService.findAll();
//   }

//   @Get(':id')
//   findOne(@Param('id') id: string) {
//     return this.likesService.findOne(id);
//   }

//   @Patch(':id')
//   update(@Param('id') id: string, @Body() updateLikeDto: UpdateLikeDto) {
//     return this.likesService.update(id, updateLikeDto);
//   }

//   @Delete(':id')
//   remove(@Param('id') id: string) {
//     return this.likesService.remove(id);
//   }
// }

@Controller('likes')
export class LikesController{
  constructor(private readonly likesService: LikesService){}

  @Post(':postId')
  like(@Req() req, @Param('postId') postId: string, dto: CreateLikeDto){
    return this.likesService.like(req.user.userId, postId, dto)
  }

  @Delete(':postId')
  unlike(@Req() req, @Param('postId') postId: string){
    return this.likesService.unlike(req.user.userid, postId)
  }

  @Public()
  @Get('post/:postId')
  countLikes(@Param('postId') postId: string){
    return this.likesService.countLikes(postId)
  }
}

