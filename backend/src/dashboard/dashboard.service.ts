import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class DashboardService {
  constructor(private prisma: PrismaService) {}

  async getStats(firmId: string) {
    const thirtyDaysLater = new Date();
    thirtyDaysLater.setDate(thirtyDaysLater.getDate() + 30);

    const sevenDaysLater = new Date();
    sevenDaysLater.setDate(sevenDaysLater.getDate() + 7);

    const sixMonthsAgo = new Date();
    sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);

    const [
      firm,
      totalOrders,
      activeOrders,
      cancelledOrders,
      totalStems,
      completedDeliveries,
      pendingDeliveries,
      upcomingWorkshops,
      seasonalVarieties,
      totalBunches,
      recentDeliveries,
      coldRooms,
    ] = await Promise.all([
      this.prisma.firm.findUnique({ where: { id: firmId } }),
      this.prisma.floralOrder.count({ where: { firmId } }),
      this.prisma.floralOrder.count({
        where: {
          firmId,
          status: { in: ['sourcing', 'preparing', 'arranging', 'ready'] },
        },
      }),
      this.prisma.floralOrder.count({ where: { firmId, status: 'cancelled' } }),
      this.prisma.stemLot.count({
        where: { firmId, condition: { in: ['fresh', 'conditioning', 'arranged'] } },
      }),
      this.prisma.deliveryRun.count({ where: { firmId, status: 'delivered' } }),
      this.prisma.deliveryRun.count({
        where: {
          firmId,
          status: { in: ['scheduled', 'loading', 'en_route'] },
          scheduledAt: { lte: sevenDaysLater },
        },
      }),
      this.prisma.arrangementWorkshop.count({
        where: {
          firmId,
          status: { in: ['scheduled', 'in_progress'] },
          scheduledAt: { lte: thirtyDaysLater },
        },
      }),
      this.prisma.flowerVariety.count({
        where: {
          firmId,
          status: { in: ['seasonal', 'discontinued'] },
        },
      }),
      this.prisma.stemLot.aggregate({
        where: { firmId },
        _sum: { bunchCount: true },
      }),
      this.prisma.deliveryRun.findMany({
        where: { firmId },
        include: {
          order: { select: { orderNumber: true, clientName: true } },
        },
        orderBy: { scheduledAt: 'desc' },
        take: 5,
      }),
      this.prisma.floralOrder.groupBy({
        by: ['coldRoomName'],
        where: { firmId, coldRoomName: { not: null } },
        _count: { id: true },
      }),
    ]);

    const totalCapacity = firm?.totalColdRooms || totalOrders || 1;
    const orderFulfillmentRate =
      totalOrders > 0 ? Math.round((activeOrders / totalOrders) * 1000) / 10 : 0;

    const monthlyTrend = await this.getMonthlyTrend(firmId, sixMonthsAgo);

    return {
      totalOrders,
      activeOrders,
      cancelledOrders,
      totalCapacity,
      orderFulfillmentRate,
      totalStems,
      completedDeliveries,
      pendingDeliveries,
      upcomingWorkshops,
      seasonalVarieties,
      totalBunches: totalBunches._sum.bunchCount || 0,
      recentDeliveries,
      coldRooms: coldRooms.map((room) => ({
        coldRoomName: room.coldRoomName,
        orderCount: room._count.id,
      })),
      monthlyTrend,
    };
  }

  private async getMonthlyTrend(firmId: string, since: Date) {
    const deliveries = await this.prisma.deliveryRun.findMany({
      where: { firmId, scheduledAt: { gte: since } },
      select: { scheduledAt: true, status: true },
    });

    const months: Record<string, { deliveryRuns: number; completed: number }> = {};

    for (let i = 5; i >= 0; i--) {
      const d = new Date();
      d.setMonth(d.getMonth() - i);
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
      months[key] = { deliveryRuns: 0, completed: 0 };
    }

    deliveries.forEach((delivery) => {
      const key = `${delivery.scheduledAt.getFullYear()}-${String(delivery.scheduledAt.getMonth() + 1).padStart(2, '0')}`;
      if (months[key]) {
        months[key].deliveryRuns++;
        if (delivery.status === 'delivered') months[key].completed++;
      }
    });

    return Object.entries(months).map(([month, data]) => ({
      month,
      ...data,
    }));
  }
}
