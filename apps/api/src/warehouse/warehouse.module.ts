import { Module } from '@nestjs/common';
import { AuditModule } from '../audit/audit.module';
import { LotsModule } from '../lots/lots.module';
import { ColdService } from './cold.service';
import { CostController } from './cost.controller';
import { CostService } from './cost.service';
import { CountService } from './count.service';
import { PartnerStockController, PartnerStockPortalController } from './partner-stock.controller';
import { PartnerStockService } from './partner-stock.service';
import { IssueController } from './issue.controller';
import { IssueService } from './issue.service';
import { ProcessingController } from './processing.controller';
import { ProcessingService } from './processing.service';
import { StockControlController } from './stock-control.controller';
import { TransferService } from './transfer.service';
import { WarehouseController } from './warehouse.controller';
import { WarehouseService } from './warehouse.service';

@Module({
  imports: [AuditModule, LotsModule],
  controllers: [PartnerStockPortalController, PartnerStockController, CostController, IssueController, StockControlController, ProcessingController, WarehouseController],
  providers: [WarehouseService, ProcessingService, IssueService, TransferService, CountService, ColdService, CostService, PartnerStockService],
})
export class WarehouseModule {}
