import { Body, Controller, Get, Param, ParseIntPipe, Post, UseGuards } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UsersService } from './users.service';       
import { use } from 'passport';  

@Controller('users')
export class UsersController {
        constructor(private UsersService: UsersService) {}

  // Principios de una API REST: hay 4 tippos de petición
  // Get -> Obtener
  // Post -> Crear
  // Put/Patch -> Actualizar
  // Delete -> Borrar
  
  //@UseGuards(JwtAuthGuard)
  @Get()//http://localhost:3000/users   -> Get
  findAll(){
    return this.UsersService.findAll();
  }

  @Get(':id')//http://localhost:3000/users/1...2...3  -> Get
  findByid(@Param ('id', ParseIntPipe)id: number){
    return this.UsersService.findAll_id(id);
  }
  

  @Post() // POST http://localhost:3000/users  ->Post
  create(@Body() user: CreateUserDto) {
    return this.UsersService.create(user);
  }


}
