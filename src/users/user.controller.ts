import { Body, Controller, Get, Param, Post } from "@nestjs/common";
import { userService } from "./user.service";
@Get()
getAllUsers() {
  return this.userService.getAllUsers();
}
@Controller("users")
export class UserController {
  constructor(private userService: userService) {}



  @Get("/:id")
  getOneUser(@Param("id") id: number) {
    return this.userService.getOneUser(id);
  }

  @Post()
  createNewUser(@Body() userData: string) {
    return this.userService.createNewUser(userData);
  }
}
