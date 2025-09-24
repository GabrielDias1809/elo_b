// src/users/dto/create-user.dto.ts
import { IsEmail, IsNotEmpty, IsEnum } from 'class-validator';
import { Role } from '../../auth/roles/roles.enum';

export class CreateUserDto {
  @IsEmail()
  email: string;

  @IsNotEmpty()
  password: string;

  @IsEnum(Role)
  role: Role;
}
