import { Test, TestingModule } from '@nestjs/testing';
import { DashboardService } from './dashboard.service';
import { PrismaService } from '../prisma/prisma.service';

describe('DashboardService', () => {
  let service: DashboardService;

  const mockPrisma = {
    firm: { findUnique: jest.fn() },
    floralOrder: { count: jest.fn(), groupBy: jest.fn() },
    stemLot: { count: jest.fn(), aggregate: jest.fn() },
    deliveryRun: {
      count: jest.fn(),
      findMany: jest.fn().mockResolvedValue([]),
    },
    arrangementWorkshop: { count: jest.fn() },
    flowerVariety: { count: jest.fn() },
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        DashboardService,
        { provide: PrismaService, useValue: mockPrisma },
      ],
    }).compile();

    service = module.get<DashboardService>(DashboardService);
    jest.clearAllMocks();
  });

  it('should return dashboard stats', async () => {
    mockPrisma.firm.findUnique.mockResolvedValue({ totalColdRooms: 3 });
    mockPrisma.floralOrder.count.mockResolvedValue(10);
    mockPrisma.stemLot.count.mockResolvedValue(24);
    mockPrisma.deliveryRun.count.mockResolvedValue(5);
    mockPrisma.stemLot.aggregate.mockResolvedValue({ _sum: { bunchCount: 48.5 } });
    mockPrisma.deliveryRun.findMany.mockResolvedValue([]);
    mockPrisma.arrangementWorkshop.count.mockResolvedValue(2);
    mockPrisma.flowerVariety.count.mockResolvedValue(1);
    mockPrisma.floralOrder.groupBy.mockResolvedValue([
      { coldRoomName: 'Soğuk-Oda-A', _count: { id: 5 } },
    ]);

    const stats = await service.getStats('firm-1');

    expect(stats).toHaveProperty('orderFulfillmentRate');
    expect(stats).toHaveProperty('totalBunches', 48.5);
    expect(stats).toHaveProperty('coldRooms');
    expect(stats).toHaveProperty('pendingDeliveries');
    expect(stats).toHaveProperty('upcomingWorkshops');
    expect(stats).toHaveProperty('seasonalVarieties');
  });
});
