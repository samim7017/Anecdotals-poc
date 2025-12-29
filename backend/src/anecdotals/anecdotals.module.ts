import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AnecdotalsService } from './anecdotals.service';
import { AnecdotalsResolver } from './anecdotals.resolver';
import { Anecdotal } from './anecdotal.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Anecdotal])],
  providers: [AnecdotalsService, AnecdotalsResolver],
  exports: [AnecdotalsService],
})
export class AnecdotalsModule {}
