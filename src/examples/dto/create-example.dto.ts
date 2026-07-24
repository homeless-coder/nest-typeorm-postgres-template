import { IsNotEmpty } from "class-validator";

export class CreateExampleDto {
    @IsNotEmpty({ message: 'No puede ir vacío' })
    name: string
}
