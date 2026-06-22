import {
  IsString, IsNotEmpty, IsOptional, IsEnum, IsArray,
  ValidateNested, IsNumber, IsBoolean, Min,
} from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { PaintType } from '@prisma/client';

export class CreateProductUnitDto {
  @ApiProperty({ example: 'Lon 5L' })
  @IsString()
  @IsNotEmpty()
  unitName: string;

  @ApiProperty({ example: 1, description: 'Tỷ lệ quy đổi so với đơn vị cơ bản' })
  @IsNumber()
  @Min(0)
  conversionRate: number;

  @ApiProperty({ example: 250000 })
  @IsNumber()
  @Min(0)
  purchasePrice: number;

  @ApiProperty({ example: 350000 })
  @IsNumber()
  @Min(0)
  retailPrice: number;

  @ApiPropertyOptional({ example: 300000 })
  @IsNumber()
  @Min(0)
  @IsOptional()
  dealerPrice?: number;

  @ApiPropertyOptional({ example: true })
  @IsBoolean()
  @IsOptional()
  isBaseUnit?: boolean;
}

export class CreateProductDto {
  @ApiProperty({ example: 'SON-JOT-NL-001' })
  @IsString()
  @IsNotEmpty()
  sku: string;

  @ApiProperty({ example: 'Sơn Jotun Essence Nội thất' })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiPropertyOptional({ example: '8935001' })
  @IsString()
  @IsOptional()
  barcode?: string;

  @ApiPropertyOptional({ enum: PaintType, example: 'INTERIOR' })
  @IsEnum(PaintType)
  @IsOptional()
  paintType?: PaintType;

  @ApiPropertyOptional({ example: '#F5E6CC' })
  @IsString()
  @IsOptional()
  colorCode?: string;

  @ApiPropertyOptional({ example: 'Kem sữa' })
  @IsString()
  @IsOptional()
  colorName?: string;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  description?: string;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  categoryId?: string;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  brandId?: string;

  @ApiProperty({ type: [CreateProductUnitDto] })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateProductUnitDto)
  units: CreateProductUnitDto[];
}
