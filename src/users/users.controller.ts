import { Controller, Get, Post, Put, Delete } from '@nestjs/common';

@Controller('users')
export class UsersController {
  @Get()
  findAll() {
    return "All users";
  }

  @Get('active-users')
  findActiveUsers() {
    return "Active users";
  }
}
