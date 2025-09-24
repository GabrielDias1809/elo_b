// src/ordens-servico/ordens-servico.controller.ts
import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  ParseIntPipe,
  HttpCode,
  NotFoundException,
} from '@nestjs/common';
import { OrdensServicoService } from './ordens-servico.service';
import { CreateOrdemServicoDto } from './dto/create-ordens-servico.dto';
import { UpdateOrdemServicoDto } from './dto/update-ordens-servico.dto';
import { Roles } from '../auth/roles/roles.decorator';
import { Role } from '../auth/roles/roles.enum';
import { AuthGuard } from '@nestjs/passport';
import { RolesGuard } from '../auth/roles/roles.guard';

@Controller('ordens-servico')
@UseGuards(AuthGuard('jwt'), RolesGuard)
export class OrdensServicoController {
  constructor(private readonly ordensServicoService: OrdensServicoService) {}

  @Post()
  @Roles(Role.ADMIN, Role.PTEC_COM)
  create(@Body() dto: CreateOrdemServicoDto) {
    return this.ordensServicoService.create(dto);
  }

  @Get()
  findAll() {
    return this.ordensServicoService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.ordensServicoService.findOne(id);
  }

  @Patch(':id')
  @Roles(Role.ADMIN, Role.PTEC_COM)
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateOrdemServicoDto,
  ) {
    const updated = await this.ordensServicoService.update(id, dto);
    if (!updated) {
      throw new NotFoundException(`Ordem com ID ${id} não encontrada`);
    }
    return { message: `Ordem ${id} atualizada com sucesso.` };
  }

  @Patch(':id/servico-realizado')
  @Roles(Role.ADMIN, Role.PTEC_COM)
  updateServicoRealizado(
    @Param('id', ParseIntPipe) id: number,
    @Body('servicoRealizado') servicoRealizado: string,
  ) {
    return this.ordensServicoService.updateServicoRealizado(id, servicoRealizado);
  }

  @Delete(':id')
  @HttpCode(204)
  @Roles(Role.ADMIN)
  async remove(@Param('id', ParseIntPipe) id: number) {
    const result = await this.ordensServicoService.remove(id);
    if (!result) {
      throw new NotFoundException(`Ordem com ID ${id} não encontrada`);
    }
    return;
  }
}
