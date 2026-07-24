import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateExampleDto } from './dto/create-example.dto';
import { UpdateExampleDto } from './dto/update-example.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Example } from './entities/example.entity';
import { Repository } from 'typeorm';

@Injectable()
export class ExamplesService {
  constructor(
    @InjectRepository(Example) private readonly exampleRepository: Repository<Example>
  ) {

  }
  create(createExampleDto: CreateExampleDto) {
    return this.exampleRepository.save(createExampleDto);
  }

  findAll() {
    return this.exampleRepository.find();
  }

  async findOne(id: number) {
    const example = await this.exampleRepository.findOneBy({ id })
    if (!example) throw new NotFoundException("The example does not exist")
    return example;
  }

  async update(id: number, updateExampleDto: UpdateExampleDto) {
    const example = await this.findOne(id)
    example.name = updateExampleDto.name
    return await this.exampleRepository.save(example)
  }

  async remove(id: number) {
    const example = await this.findOne(id)
    await this.exampleRepository.remove(example)
    return `Example number ${id} has been removed`
  }
}
