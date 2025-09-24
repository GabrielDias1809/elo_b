// src/ordens-servico/ordens-servico.service.ts
import { Injectable, NotFoundException, UseGuards } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { OrdemServico } from './entities/ordens-servico.entity';
import { CreateOrdemServicoDto } from './dto/create-ordens-servico.dto';
import { UpdateOrdemServicoDto } from './dto/update-ordens-servico.dto'
import { Role } from 'src/auth/roles/roles.enum';

@Injectable()
export class OrdensServicoService {
  constructor(
    @InjectRepository(OrdemServico)
    private readonly ordemRepo: Repository<OrdemServico>,
  ) {}

  create(dto: CreateOrdemServicoDto) {
    const ordem = this.ordemRepo.create(dto);
    return this.ordemRepo.save(ordem);
  }

  findAll() {
    return this.ordemRepo.find({ order: { id: 'DESC' } });
  }

  findOne(id: number) {
    return this.ordemRepo.findOneBy({ id });
  }

  async update(id: number, dto: UpdateOrdemServicoDto) {
    const ordem = await this.ordemRepo.preload({ id, ...dto });
    if (!ordem) {
      throw new NotFoundException(`Ordem com ID ${id} não encontrada`);
    }
    return this.ordemRepo.save(ordem);
  }

  async updateServicoRealizado(id: number, servicoRealizado: string) {
    const ordem = await this.findOne(id);
    if (!ordem) {
      throw new NotFoundException(`Ordem com ID ${id} não encontrada`);
    }
    ordem.servicoRealizado = servicoRealizado;
    return this.ordemRepo.save(ordem);
  }

  async remove(id: number) {
    const ordem = await this.findOne(id);
    if (!ordem) {
      throw new NotFoundException(`Ordem com ID ${id} não encontrada`);
    }
    return this.ordemRepo.remove(ordem);
  }
}
