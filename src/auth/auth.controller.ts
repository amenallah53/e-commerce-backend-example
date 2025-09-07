import { Controller, Post, Req, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import { LocalAuthGuard } from './local-auth.guard';


@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}
  
  @UseGuards(LocalAuthGuard) // kicks in → calls LocalStrategy.validate(email, password)
  @Post('login')
  async login(@Req() req) {
    // Implement login logic here
    const token = this.authService.login(req.user.id);
    return {
      id: req.user.id,
      username: req.user.username,
      access_token: token,
    }
  }

  
  
}
