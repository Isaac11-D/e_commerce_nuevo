import { RegisterAuthDto } from './dto/register-auth.dto';
import { LoginAuthDto } from './dto/login-auth.dto';
import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {} // <-- Falta esta línea

  @Post('register') // http://localhost:3000/auth/register -> POST
  register(@Body() user: RegisterAuthDto) {
    return this.authService.register(user);
  }
    @Post('login') // http://localhost:3000/auth/login -> POST
  login(@Body() user: LoginAuthDto) {
    return this.authService.login(user);
  }
}