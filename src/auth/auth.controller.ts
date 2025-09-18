import { Body, Post, Controller, Get, Req, Patch } from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';
import { Public } from 'src/decorators/public';
import { LoginDto } from './dto/login.dto';
import { UpdateProfileDto } from './dto/update-profile.dto';

@Controller('auth')
export class AuthController {
    constructor(private readonly authService: AuthService){}

    @Public()
    @Post('register')
    register(@Body() registerDto: RegisterDto){
        return this.authService.register(registerDto)
    }

    @Public()
    @Post('login')
    login(@Body() loginDto: LoginDto){
        return this.authService.login(loginDto)
    }

    @Get('profile')
    profile(@Req() req){
        return this.authService.profile(req.user.id)
    }

    @Patch('profile')
    updateProfile(@Req() req, @Body() updateProfileDto: UpdateProfileDto){
        return this.authService.updateProfile(req.user.id, updateProfileDto)
    }
}
