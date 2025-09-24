// src/ordens-servico/dto/update-ordem-servico.dto.ts
import { PartialType } from '@nestjs/mapped-types';
import { CreateOrdemServicoDto } from './create-ordens-servico.dto';

export class UpdateOrdemServicoDto extends PartialType(CreateOrdemServicoDto) {}
