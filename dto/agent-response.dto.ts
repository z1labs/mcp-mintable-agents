import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IAgentMetadata } from '../interfaces/agent-metadata.interface';

export class AgentNftResponseDto {
  @ApiProperty({
    example: '123e4567-e89b-12d3-a456-426614174000',
    description: 'Database ID',
  })
  id: string;

  @ApiProperty({
    example: '1',
    description: 'NFT Token ID',
  })
  tokenId: string;

  @ApiProperty({
    example: '0x1234567890123456789012345678901234567890',
    description: 'Smart contract address',
  })
  contractAddress: string;

  @ApiProperty({
    example: 'base',
    description: 'Blockchain network name',
  })
  chainName: string;

  @ApiProperty({
    example: 'ipfs://QmX...',
    description: 'URL to metadata JSON',
  })
  metadataUrl: string;

  @ApiPropertyOptional({
    description: 'Cached metadata JSON',
  })
  metadataJson?: IAgentMetadata;

  @ApiPropertyOptional({
    example: 'sha256:abc123def456...',
    description: 'Model hash from contract',
  })
  modelHash?: string;

  @ApiPropertyOptional({
    example: 'ipfs://QmWeights...',
    description: 'Weights URL from contract',
  })
  weightsUrl?: string;

  @ApiPropertyOptional({
    example: '1.0.0',
    description: 'Agent version',
  })
  version?: string;

  @ApiPropertyOptional({
    example: '0x9876543210987654321098765432109876543210',
    description: 'System wallet address',
  })
  systemWallet?: string;

  @ApiPropertyOptional({
    example: '0xabcdef1234567890...',
    description: 'Mint transaction hash',
  })
  txHash?: string;

  @ApiPropertyOptional({
    example: 'https://cypher.socialscan.io/tx/0xabc...',
    description: 'Block explorer URL',
  })
  cypherScanUrl?: string;

  @ApiProperty({
    example: true,
    description: 'Whether the NFT is active',
  })
  isActive: boolean;

  @ApiProperty({
    example: '2025-10-09T12:00:00Z',
    description: 'Creation timestamp',
  })
  createdAt: Date;

  @ApiProperty({
    example: '2025-10-09T12:00:00Z',
    description: 'Last update timestamp',
  })
  updatedAt: Date;
}

export class MintAgentResponseDto {
  @ApiProperty({
    example: true,
    description: 'Whether the operation was successful',
  })
  success: boolean;

  @ApiProperty({
    example: '1',
    description: 'NFT Token ID',
  })
  tokenId: string;

  @ApiProperty({
    example: '0x1234567890123456789012345678901234567890',
    description: 'Contract address',
  })
  contractAddress: string;

  @ApiProperty({
    example: '0xabcdef1234567890...',
    description: 'Transaction hash',
  })
  txHash: string;

  @ApiProperty({
    example: 'https://cypher.socialscan.io/tx/0xabc...',
    description: 'Block explorer URL for transaction',
  })
  explorerUrl: string;

  @ApiPropertyOptional({
    example: 'https://cypher.socialscan.io/token/0x1234...?a=1',
    description: 'Block explorer URL for NFT token',
  })
  tokenUrl?: string;

  @ApiPropertyOptional({
    description: 'NFT details',
  })
  agentNft?: AgentNftResponseDto;

  @ApiProperty({
    example: 'Agent NFT minted successfully!',
    description: 'Human-readable message',
  })
  message: string;
}
