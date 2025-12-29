import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Anecdotal } from './anecdotal.entity';
import { CreateAnecdotalInput, UpdateAnecdotalInput, FilterAnecdotalInput } from './dto/anecdotal.input';

@Injectable()
export class AnecdotalsService {
  constructor(
    @InjectRepository(Anecdotal)
    private anecdotalsRepository: Repository<Anecdotal>,
  ) {}

  async findAll(filter?: FilterAnecdotalInput, limit = 50, offset = 0): Promise<Anecdotal[]> {
    const query = this.anecdotalsRepository.createQueryBuilder('anecdotal');

    if (filter) {
      if (filter.studentName) {
        query.andWhere('anecdotal.studentName LIKE :studentName', {
          studentName: `%${filter.studentName}%`,
        });
      }
      if (filter.behaviorType) {
        query.andWhere('anecdotal.behaviorType = :behaviorType', {
          behaviorType: filter.behaviorType,
        });
      }
      if (filter.status) {
        query.andWhere('anecdotal.status = :status', {
          status: filter.status,
        });
      }
      if (filter.grade) {
        query.andWhere('anecdotal.grade = :grade', {
          grade: filter.grade,
        });
      }
      if (filter.subject) {
        query.andWhere('anecdotal.subject LIKE :subject', {
          subject: `%${filter.subject}%`,
        });
      }
    }

    return query
      .orderBy('anecdotal.createdAt', 'DESC')
      .take(limit)
      .skip(offset)
      .getMany();
  }

  async findOne(id: number): Promise<Anecdotal> {
    const anecdotal = await this.anecdotalsRepository.findOne({ where: { id } });
    if (!anecdotal) {
      throw new NotFoundException(`Anecdotal with ID ${id} not found`);
    }
    return anecdotal;
  }

  async create(createAnecdotalInput: CreateAnecdotalInput): Promise<Anecdotal> {
    const anecdotal = this.anecdotalsRepository.create(createAnecdotalInput);
    return this.anecdotalsRepository.save(anecdotal);
  }

  async update(id: number, updateAnecdotalInput: UpdateAnecdotalInput): Promise<Anecdotal> {
    const anecdotal = await this.findOne(id);
    Object.assign(anecdotal, updateAnecdotalInput);
    return this.anecdotalsRepository.save(anecdotal);
  }

  async delete(id: number): Promise<boolean> {
    const result = await this.anecdotalsRepository.delete(id);
    return result.affected > 0;
  }
}
