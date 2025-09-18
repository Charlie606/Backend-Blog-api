import { BadRequestException, ConflictException, Injectable, NotFoundException, UnauthorizedException } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { PrismaService } from "src/prisma/prisma.service";
import { UsersService } from "src/users/users.service";
import { RegisterDto } from "./dto/register.dto";
import { hash, compare } from 'bcrypt' //import manually
import { CreateUserDto } from "src/users/dto/create-user.dto";
import { JwtPayload } from "src/interface/jwt-payload";
import { LoginDto } from "./dto/login.dto";
import { UpdateProfileDto } from "./dto/update-profile.dto";

@Injectable()
export class AuthService {
    constructor(
        private readonly prisma: PrismaService,
        private readonly usersService: UsersService,
        private readonly jwtService: JwtService
    ){}

    //register
    async register(registerDto: RegisterDto){
        try{
            const hashedPassword = await hash(registerDto.password, 10)

            const createUser =await this.usersService.create({
                ...registerDto,
                password: hashedPassword
            })

            const payload: JwtPayload = {sub: createUser.id, email: createUser.email, role: createUser.role}
            const token = await this.jwtService.signAsync(payload)
            return {
                token,
                user: { id: createUser.id, email: createUser.email, role: createUser.role}
            }

        }catch(err){
            if(err.code === 'P2002'){
                throw new ConflictException('email already exist')
            }
            throw err;
        }
    }

    //login
    async login(loginDto: LoginDto){
        const user = await this.prisma.user.findFirst({
            where: {email: loginDto.username}
        })
        if(!user || await compare(loginDto.password, user.password)) throw new NotFoundException('Invalid Credentials')

        const payload: JwtPayload = {sub: user.id, email: user.email, role: user.role}

        const token = await this.jwtService.signAsync(payload)
        return {
            token,
            user: {id: user.id, email: user.email, role: user.role}
        }
    }

    //profile
    async profile(id: string){
        const user = await this.usersService.findOne(id)

        if(!user) throw new BadRequestException("User not found")

            //exclude password
            const {password, ...result} = user
            return result
    }

    async updateProfile(id: string, updateProfileDto: UpdateProfileDto){
        const user = await this.usersService.update(id, updateProfileDto)

        //exclude password
        const {password, ...result} = user
        return result
    }
}