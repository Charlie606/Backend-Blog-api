import { IsNotEmpty, IsSemVer, IsString } from "class-validator";

export class LoginDto {
    @IsString()
    @IsNotEmpty()
    username: string


    @IsString()
    @IsNotEmpty()
    password: string
}