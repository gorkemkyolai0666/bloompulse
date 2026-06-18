import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateVarietyDto, UpdateVarietyDto } from './dto/variety.dto';

@Injectable()
export class VarietiesService {
  constructor(private prisma: PrismaService) {}

  async list(firmId: string, params: { page?: number; status?: string }) {
    const page = params.page || 1;
    const limit = 20;
    const where: Record<string, unknown> = { firmId };
    if (params.status) where.status = params.status;

    const [data, total] = await Promise.all([
      this.prisma.flowerVariety.findMany({
        where,
        orderBy: { title: 'asc' },
        skip: (page - 1) * limit,
        take: limit,
      }),
      this.prisma.flowerVariety.count({ where }),
    ]);

    return { data, total, page, limit, totalPages: Math.ceil(total / limit) };
  }

  async get(firmId: string, id: string) {
    const glaze = await this.prisma.flowerVariety.findFirst({
      where: { id, firmId },
    });
    if (!glaze) throw new NotFoundException('Flower variety not found');
    return glaze;
  }

  async create(firmId: string, dto: CreateVarietyDto) {
    return this.prisma.flowerVariety.create({ data: { ...dto, firmId } });
  }

  async update(firmId: string, id: string, dto: UpdateVarietyDto) {
    await this.get(firmId, id);
    return this.prisma.flowerVariety.update({ where: { id }, data: dto });
  }

  async remove(firmId: string, id: string) {
    await this.get(firmId, id);
    return this.prisma.flowerVariety.delete({ where: { id } });
  }
}
