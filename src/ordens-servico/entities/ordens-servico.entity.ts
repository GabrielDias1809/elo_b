// src/ordens-servico/entities/ordem-servico.entity.ts
import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
  } from 'typeorm';
  
  @Entity('ordens_servico')
  export class OrdemServico {
    @PrimaryGeneratedColumn()
    id: number;
  
    @Column()
    ordemServico: string;
  
    @Column()
    situacao: 'aberta' | 'fechada';
  
    @Column()
    om: string;
  
    @Column()
    marcaMaterial: string;
  
    @Column()
    mem: string;
  
    @Column()
    sistema: string;
  
    @Column()
    servicoSolicitado: string;
  
    @Column({ nullable: true })
    servicoRealizado: string;
  
    @Column()
    situacaoAtual: string;
  
    @Column({ type: 'date' })
    inicioServico: Date;
  
    @Column({ type: 'date' })
    fimServico: Date;
  }
  