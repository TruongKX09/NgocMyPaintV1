import { IsNotEmpty, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateBrandDto {
  @ApiProperty({ example: 'Jotun' })
  @IsString()
  @IsNotEmpty()
  name: string;
}
