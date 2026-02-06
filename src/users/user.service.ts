import { Injectable } from "@nestjs/common";

@Injectable()
export class userService {
  private users: any[] = [];

  getAllUsers() {
    return this.users;
  }

  getOneUser(id: number) {
    return this.users.find((user) => user.id === id);
  }

  createNewUser(userData:any) {
    return this.users.push(userData)
  }
}
