import { Body, Controller, Post } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UsersService } from './users.service';

@Controller('users')
export class UsersController {
        constructor(private UsersService: UsersService) {}

  // Principios de una API REST: hay 4 tippos de petición
  // Get -> Obtener
  // Post -> Crear
  // Put/Patch -> Actualizar
  // Delete -> Borrar

  @Post() // POST http://localhost:3000/users
  create(@Body() user: CreateUserDto) {
    return this.UsersService.create(user);
  }
}
