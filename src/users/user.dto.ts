import {IsEmail, IsNumber, IsString, Length} from "class-validator";

export class CreateUserDto {
    @IsNumber({}, {message: 'this value not a number'})
    id: number;
    @IsString()
    @Length(5, 100, {message: 'name should more than 3 and less than 100'})
    name: string;
    @IsNumber({}, {message: 'this value not a number'})
    age: number;
    @IsString()
    @Length(5, 100, {message: 'name should more than 3 and less than 100'})
    job: string;
}

export class LoginDto {
    @IsEmail({} , {message: 'this email not a string'})
    email: string;
}