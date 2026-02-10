import {Body, Controller, Get, Param, ParseIntPipe, Post, UseInterceptors, ValidationPipe} from "@nestjs/common";
import { userService } from "./user.service";
import {CreateUserDto, LoginDto} from "./user.dto";
import {EmailPipe} from "./email.pipe";
import {UserInterceptor} from "./interceptor/logging.interceptor";

@Controller("users")
export class UserController {
  constructor(private userService: userService) {}
  @UseInterceptors(UserInterceptor)
  @Get("getAllUsers")
  getAllUsers() {
    return this.userService.getAllUsers();
  }

  @Get("/:id")
  getOneUser(@Param("id" , ParseIntPipe) id: number) {
    return this.userService.getOneUser(id);
  }

  @Post()
  createNewUser(@Body() userDto: CreateUserDto) {
    return this.userService.createNewUser(userDto);
  }

  @Post("login")
  email(@Body() LoginDto: LoginDto) {
    return LoginDto.email
  }
  /*@Post("register")
  register(@Body("email" , EmailPipe) email:string) {
    return email
  }*/
}
