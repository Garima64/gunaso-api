import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CommonModule } from './common/common.module';
import { AuthModule } from './auth/auth.module';
import { CategoriesModule } from './categories/categories.module';
import { WardsModule } from './wards/wards.module';
import { TicketsModule } from './tickets/tickets.module';
import { StaffModule } from './staff/staff.module';

@Module({
  imports: [CommonModule, AuthModule, CategoriesModule, WardsModule, TicketsModule, StaffModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
