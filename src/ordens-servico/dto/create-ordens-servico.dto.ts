// src/ordens-servico/dto/create-ordem-servico.dto.ts
import {
    IsString,
    IsIn,
    IsOptional,
    IsDateString,
  } from 'class-validator';
  
  export class CreateOrdemServicoDto {
    @IsString()
    ordemServico: string;
  
    @IsIn(['aberta', 'fechada'])
    situacao: 'aberta' | 'fechada';
  
    @IsString()
    om: string;
  
    @IsString()
    marcaMaterial: string;
  
    @IsString()
    mem: string;
  
    @IsString()
    sistema: string;
  
    @IsString()
    servicoSolicitado: string;
  
    @IsOptional()
    @IsString()
    servicoRealizado?: string;
  
    @IsString()
    situacaoAtual: string;
  
    @IsDateString()
    inicioServico: string;
  
    @IsDateString()
    fimServico: string;
  }
  