import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateStoreDto } from './dto/create-store.dto';
import { UpdateStoreDto } from './dto/update-store.dto';

@Injectable()
export class StoreService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreateStoreDto, userId: string) {
    const store = await this.prisma.store.create({ data: dto });

    await this.prisma.userStore.create({
      data: { userId, storeId: store.id, role: 'OWNER' },
    });

    return store;
  }

  async findAll(userId: string) {
    const userStores = await this.prisma.userStore.findMany({
      where: { userId },
      include: { store: true },
    });
    return userStores.map((us: any) => ({ ...us.store, role: us.role }));
  }

  async findOne(id: string) {
    const store = await this.prisma.store.findUnique({
      where: { id },
      include: {
        users: {
          include: { user: { select: { id: true, fullName: true, email: true } } },
        },
      },
    });
    if (!store) throw new NotFoundException('Chi nhánh không tồn tại');
    return store;
  }

  async update(id: string, dto: UpdateStoreDto) {
    await this.findOne(id);
    return this.prisma.store.update({ where: { id }, data: dto });
  }
}
