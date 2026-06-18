import { Module } from '@nestjs/common';
import { PrismaModule } from './prisma/prisma.module';
import { AuthModule } from './auth/auth.module';
import { HealthModule } from './health/health.module';
import { FirmModule } from './firm/firm.module';
import { OrdersModule } from './orders/orders.module';
import { StemsModule } from './stems/stems.module';
import { DeliveriesModule } from './deliveries/deliveries.module';
import { WorkshopsModule } from './workshops/workshops.module';
import { VarietiesModule } from './varieties/varieties.module';
import { DashboardModule } from './dashboard/dashboard.module';

@Module({
  imports: [
    PrismaModule,
    HealthModule,
    AuthModule,
    FirmModule,
    OrdersModule,
    StemsModule,
    DeliveriesModule,
    WorkshopsModule,
    VarietiesModule,
    DashboardModule,
  ],
})
export class AppModule {}
