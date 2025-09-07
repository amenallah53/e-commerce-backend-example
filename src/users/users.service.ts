import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './entities/user.entity';

@Injectable()
export class UsersService {

  constructor(@InjectRepository(User) private UserRepo: Repository<User>) {}

  async create(createUserDto: CreateUserDto) {
    const newUser = await this.UserRepo.create(createUserDto);
    return await this.UserRepo.save(newUser);
  }

  findAll() {
    return this.UserRepo.find();
  }

  findOne(id: number) {
    return this.UserRepo.findOne({ 
      where: { id },
      select: ['id', 'username', 'firstName', 'lastName', 'email']
    });
  }

  findByEmail(email: string) {
    return this.UserRepo.findOne({ where: { email } });
  }

  update(id: number, updateUserDto: UpdateUserDto) {
    return this.UserRepo.update(id, updateUserDto);
  }

  remove(id: number) {
    return this.UserRepo.delete(id);
  }
}
