import { PartialType } from '@nestjs/mapped-types';
import { CreateExampleDto } from './create-example.dto';
import { IsNotEmpty } from 'class-validator';

export class UpdateExampleDto extends PartialType(CreateExampleDto) {
    @IsNotEmpty({ message: "No puede ir vacío" })
    name: string
}
