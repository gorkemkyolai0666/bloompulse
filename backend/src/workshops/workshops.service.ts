import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateWorkshopDto, UpdateWorkshopDto } from './dto/workshop.dto';

@Injectable()
export class WorkshopsService {
  constructor(private prisma: PrismaService) {}

  async list(firmId: string, params: { page?: number; status?: string }) {
    const page = params.page || 1;
    const limit = 20;
    const where: Record<string, unknown> = { firmId };
    if (params.status) where.status = params.status;

    const [data, total] = await Promise.all([
      this.prisma.arrangementWorkshop.findMany({
        where,
        orderBy: { scheduledAt: 'asc' },
        skip: (page - 1) * limit,
        take: limit,
      }),
      this.prisma.arrangementWorkshop.count({ where }),
    ]);

    return { data, total, page, limit, totalPages: Math.ceil(total / limit) };
  }

  async get(firmId: string, id: string) {
    const arrangementWorkshop = await this.prisma.arrangementWorkshop.findFirst({
      where: { id, firmId },
    });
    if (!arrangementWorkshop) throw new NotFoundException('Arrangement workshop not found');
    return arrangementWorkshop;
  }

  async create(firmId: string, dto: CreateWorkshopDto) {
    return this.prisma.arrangementWorkshop.create({
      data: {
        ...dto,
        firmId,
        scheduledAt: new Date(dto.scheduledAt),
      },
    });
  }

  async update(firmId: string, id: string, dto: UpdateWorkshopDto) {
    await this.get(firmId, id);
    const { scheduledAt, ...rest } = dto;
    return this.prisma.arrangementWorkshop.update({
      where: { id },
      data: {
        ...rest,
        ...(scheduledAt ? { scheduledAt: new Date(scheduledAt) } : {}),
      },
    });
  }

  async remove(firmId: string, id: string) {
    await this.get(firmId, id);
    return this.prisma.arrangementWorkshop.delete({ where: { id } });
  }
}
