import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './user.entity'; 
import { CreateUserDto } from './dto/create-user.dto'; 

@Injectable()
export class UsersService {

  constructor(
    @InjectRepository(User) private usersRepository: Repository<User>
  ) {}

  // Método para almacenar un nuevo usuario
create(user: CreateUserDto) {
    const newUser = this.usersRepository.create(user);
    return  this.usersRepository.save(newUser);
  }

findAll() {
  return this.usersRepository.find();
}

findAll_id(id: number) {
  return this.usersRepository.findOneBy({id});
}

}