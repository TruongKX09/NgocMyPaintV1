import { IsOptional, IsString, IsEnum, IsInt, Min } from 'class-validator';
import { Type } from 'class-transformer';
import { ApiPropertyOptional } from '@nestjs/swagger';
import { PaintType } from '@prisma/client';

export class QueryProductDto {
  @ApiPropertyOptional({ description: 'Tìm theo tên, SKU, mã màu, barcode' })
  @IsString()
  @IsOptional()
  search?: string;

  @ApiPropertyOptional({ enum: PaintType })
  @IsEnum(PaintType)
  @IsOptional()
  paintType?: PaintType;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  brandId?: string;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  categoryId?: string;

  @ApiPropertyOptional({ default: 1 })
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @IsOptional()
  page?: number = 1;

  @ApiPropertyOptional({ default: 20 })
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @IsOptional()
  limit?: number = 20;
}
