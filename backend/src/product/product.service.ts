import { Injectable, NotFoundException } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { QueryProductDto } from './dto/query-product.dto';

@Injectable()
export class ProductService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreateProductDto) {
    const { units, ...productData } = dto;

    return this.prisma.product.create({
      data: {
        ...productData,
        units: {
          create: units.map((u) => ({
            unitName: u.unitName,
            conversionRate: u.conversionRate,
            purchasePrice: u.purchasePrice,
            retailPrice: u.retailPrice,
            dealerPrice: u.dealerPrice ?? 0,
            isBaseUnit: u.isBaseUnit ?? false,
          })),
        },
      },
      include: { units: true, brand: true, category: true },
    });
  }

  async findAll(query: QueryProductDto) {
    const { search, paintType, brandId, categoryId, page = 1, limit = 20 } = query;

    const where: Prisma.ProductWhereInput = {
      isActive: true,
      ...(paintType && { paintType }),
      ...(brandId && { brandId }),
      ...(categoryId && { categoryId }),
      ...(search && {
        OR: [
          { name: { contains: search, mode: 'insensitive' } },
          { sku: { contains: search, mode: 'insensitive' } },
          { colorCode: { contains: search, mode: 'insensitive' } },
          { colorName: { contains: search, mode: 'insensitive' } },
          { barcode: { contains: search, mode: 'insensitive' } },
        ],
      }),
    };

    const [items, total] = await Promise.all([
      this.prisma.product.findMany({
        where,
        include: { units: true, brand: true, category: true },
        skip: (page - 1) * limit,
        take: limit,
        orderBy: { createdAt: 'desc' },
      }),
      this.prisma.product.count({ where }),
    ]);

    return {
      items,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  async findOne(id: string) {
    const product = await this.prisma.product.findUnique({
      where: { id },
      include: {
        units: true,
        brand: true,
        category: true,
        inventory: { include: { store: { select: { id: true, name: true } } } },
        comboItems: {
          include: { childProduct: { select: { id: true, name: true, sku: true } } },
        },
      },
    });
    if (!product) throw new NotFoundException('Sản phẩm không tồn tại');
    return product;
  }

  async update(id: string, dto: UpdateProductDto) {
    await this.findOne(id);
    return this.prisma.product.update({
      where: { id },
      data: dto,
      include: { units: true, brand: true, category: true },
    });
  }

  async remove(id: string) {
    await this.findOne(id);
    return this.prisma.product.update({
      where: { id },
      data: { isActive: false },
    });
  }
}
