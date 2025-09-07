import { Controller, Get, Render, Req, UseGuards } from '@nestjs/common';
import { AppService } from './app.service';
import { JwtAuthGuard } from './auth/guards/jwt-auth/jwt-auth.guard';
import { UsersService } from './users/users.service';

@Controller()
export class AppController {
  constructor(
    private readonly appService: AppService,
    private readonly usersService: UsersService
  ) {}

  @Get()
  @Render('index')
  index() {
    return { message: this.appService.getHello() };
  }
  
  @UseGuards(JwtAuthGuard)
  @Get('profile')
  findOne(@Req() req) {
    return this.usersService.findOne(req.user.id);
  }
  
}
