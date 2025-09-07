import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { UsersService } from 'src/users/users.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from 'src/users/entities/user.entity';
import { LocalStrategy } from './strategies/local.strategy';
import { JwtModule } from '@nestjs/jwt';
import jwtConfig from './config/jwt.config';
import { ConfigModule } from '@nestjs/config';
import { JwtStrategy } from './strategies/jwt.strategy';

@Module({
  imports: [
    TypeOrmModule.forFeature([User]), // import User entity for UsersService
    JwtModule.registerAsync(jwtConfig.asProvider()), // configure JWT module asynchronously
    ConfigModule.forFeature(jwtConfig), // register JWT config
  ],
  controllers: [AuthController],
  providers: [AuthService,UsersService,LocalStrategy,JwtStrategy],
})
export class AuthModule {}
