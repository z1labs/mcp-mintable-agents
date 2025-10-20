import { IsString, IsUrl, IsOptional, Matches } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateAgentDto {
  @ApiProperty({
    example: 'https://ipfs.io/ipfs/QmXyz123.../metadata.json',
    description: 'URL to agent metadata JSON',
  })
  @IsString()
  @IsUrl()
  metadataUrl: string;

  @ApiPropertyOptional({
    example: 'base',
    description: 'Blockchain network (defaults to "base")',
  })
  @IsString()
  @IsOptional()
  chainName?: string;

  @ApiPropertyOptional({
    example: '1.0.0',
    description: 'Agent version (semantic versioning)',
  })
  @IsString()
  @IsOptional()
  @Matches(/^\d+\.\d+\.\d+$/, {
    message: 'Version must follow semantic versioning (e.g., 1.0.0)',
  })
  version?: string;
}

export class GetAgentTemplateDto {
  // Empty DTO, no parameters needed
}

export class ListMyAgentsDto {
  @ApiPropertyOptional({
    example: 'base',
    description: 'Filter by blockchain network',
  })
  @IsString()
  @IsOptional()
  chainName?: string;

  @ApiPropertyOptional({
    example: 10,
    description: 'Limit number of results (default: 10)',
  })
  @IsOptional()
  limit?: number;

  @ApiPropertyOptional({
    example: 0,
    description: 'Offset for pagination (default: 0)',
  })
  @IsOptional()
  offset?: number;
}

export class GetAgentDetailsDto {
  @ApiProperty({
    example: '1',
    description: 'NFT Token ID',
  })
  @IsString()
  tokenId: string;

  @ApiProperty({
    example: 'base',
    description: 'Blockchain network',
  })
  @IsString()
  chainName: string;

  @ApiPropertyOptional({
    example: '0x1234...5678',
    description: 'Contract address (optional, uses default if not provided)',
  })
  @IsString()
  @IsOptional()
  contractAddress?: string;
}
