import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { McpMintableAgentsService } from './mcp-mintable-agents.service';
import { AgentNft } from 'modules/database/entities/agent-nft.entity';
import { AgentNftRepository } from 'modules/database/repository/agent-nft.repository';
import { EvmUtils } from 'modules/blockchain/evm.utils';
import { KmsModule } from 'modules/kms/kms.module';
import { DatabaseModule } from 'modules/database/database.module';

@Module({
  imports: [TypeOrmModule.forFeature([AgentNft]), KmsModule, DatabaseModule],
  providers: [McpMintableAgentsService, AgentNftRepository, EvmUtils],
  exports: [McpMintableAgentsService],
})
export class McpMintableAgentsModule {}
