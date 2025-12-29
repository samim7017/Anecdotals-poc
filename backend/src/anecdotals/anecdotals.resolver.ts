import { Resolver, Query, Mutation, Args, Int } from '@nestjs/graphql';
import { AnecdotalsService } from './anecdotals.service';
import { Anecdotal } from './anecdotal.entity';
import { CreateAnecdotalInput, UpdateAnecdotalInput, FilterAnecdotalInput } from './dto/anecdotal.input';

@Resolver(() => Anecdotal)
export class AnecdotalsResolver {
  constructor(private readonly anecdotalsService: AnecdotalsService) {}

  @Query(() => [Anecdotal], { name: 'anecdotals' })
  async findAll(
    @Args('filter', { type: () => FilterAnecdotalInput, nullable: true }) filter?: FilterAnecdotalInput,
    @Args('limit', { type: () => Int, nullable: true }) limit?: number,
    @Args('offset', { type: () => Int, nullable: true }) offset?: number,
  ): Promise<Anecdotal[]> {
    return this.anecdotalsService.findAll(filter, limit, offset);
  }

  @Query(() => Anecdotal, { name: 'anecdotal' })
  async findOne(@Args('id', { type: () => Int }) id: number): Promise<Anecdotal> {
    return this.anecdotalsService.findOne(id);
  }

  @Mutation(() => Anecdotal)
  async createAnecdotal(
    @Args('createAnecdotalInput') createAnecdotalInput: CreateAnecdotalInput,
  ): Promise<Anecdotal> {
    return this.anecdotalsService.create(createAnecdotalInput);
  }

  @Mutation(() => Anecdotal)
  async updateAnecdotal(
    @Args('id', { type: () => Int }) id: number,
    @Args('updateAnecdotalInput') updateAnecdotalInput: UpdateAnecdotalInput,
  ): Promise<Anecdotal> {
    return this.anecdotalsService.update(id, updateAnecdotalInput);
  }

  @Mutation(() => Boolean)
  async deleteAnecdotal(@Args('id', { type: () => Int }) id: number): Promise<boolean> {
    return this.anecdotalsService.delete(id);
  }
}
