// src/auth/auth.service.ts
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
  ) {}

  async validateUser(email: string, password: string) {
    const user = await this.usersService.findByEmail(email);
    if (user && await bcrypt.compare(password, user.password)) {
      const { password, ...result } = user;
      return result;
    }
    return null;
  }

  async login(email: string, password: string) {
    const user = await this.usersService.findByEmail(email);
  
    console.log('[LOGIN] E-mail:', email);
    console.log('[LOGIN] Usuário encontrado:', !!user);
    console.log('[LOGIN] Hash do banco:', user?.password);
  
    if (!user) throw new UnauthorizedException('Usuário não encontrado');
  
    const senhaValida = await bcrypt.compare(password, user.password);
    console.log('[LOGIN] Senha válida?', senhaValida);
  
    if (!senhaValida) {
      throw new UnauthorizedException('Senha incorreta');
    }
  
    const payload = { sub: user.id, email: user.email, role: user.role };
    return {
      access_token: this.jwtService.sign(payload),
    };
  }  
}
