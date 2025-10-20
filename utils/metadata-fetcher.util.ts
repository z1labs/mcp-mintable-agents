import { Logger } from '@nestjs/common';
import axios from 'axios';
import { IAgentMetadata } from '../interfaces/agent-metadata.interface';

/**
 * Utility for fetching metadata from various sources
 */
export class MetadataFetcher {
  private static readonly logger = new Logger(MetadataFetcher.name);
  private static readonly TIMEOUT = 30000; // 30 seconds

  /**
   * Fetch metadata from URL
   * Supports: HTTP(S), IPFS gateways
   */
  static async fetch(url: string): Promise<IAgentMetadata> {
    try {
      this.logger.log(`Fetching metadata from: ${url}`);

      const resolvedUrl = this.resolveUrl(url);

      const response = await axios.get(resolvedUrl, {
        timeout: this.TIMEOUT,
        headers: {
          'Accept': 'application/json',
          'User-Agent': 'MintableAIAgents/1.0',
        },
        validateStatus: (status) => status === 200,
      });

      if (!response.data || typeof response.data !== 'object') {
        throw new Error('Invalid metadata format: expected JSON object');
      }

      this.logger.log(`Successfully fetched metadata for: ${response.data.name || 'Unknown'}`);

      return response.data as IAgentMetadata;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        if (error.code === 'ECONNABORTED') {
          throw new Error('Metadata fetch timeout: URL took too long to respond');
        }
        if (error.response) {
          throw new Error(
            `Failed to fetch metadata: HTTP ${error.response.status} - ${error.response.statusText}`,
          );
        }
        throw new Error(`Failed to fetch metadata: ${error.message}`);
      }
      throw error;
    }
  }

  /**
   * Resolve URL to use public gateways for IPFS/Arweave
   */
  private static resolveUrl(url: string): string {
    // IPFS URLs
    if (url.startsWith('ipfs://')) {
      const hash = url.replace('ipfs://', '');
      return `https://ipfs.io/ipfs/${hash}`;
    }

    // Arweave URLs
    if (url.startsWith('ar://')) {
      const txId = url.replace('ar://', '');
      return `https://arweave.net/${txId}`;
    }

    // Already HTTP(S)
    return url;
  }

  /**
   * Try multiple IPFS gateways if one fails
   */
  private static readonly IPFS_GATEWAYS = [
    'https://ipfs.io/ipfs/',
    'https://gateway.pinata.cloud/ipfs/',
    'https://cloudflare-ipfs.com/ipfs/',
    'https://dweb.link/ipfs/',
  ];

  /**
   * Fetch from IPFS with fallback gateways
   */
  static async fetchFromIPFS(hash: string): Promise<IAgentMetadata> {
    const errors: string[] = [];

    for (const gateway of this.IPFS_GATEWAYS) {
      try {
        const url = `${gateway}${hash}`;
        this.logger.log(`Trying IPFS gateway: ${gateway}`);
        return await this.fetch(url);
      } catch (error) {
        const errorMessage = error instanceof Error ? error.message : String(error);
        this.logger.warn(`Gateway ${gateway} failed: ${errorMessage}`);
        errors.push(errorMessage);
      }
    }

    throw new Error(
      `Failed to fetch from all IPFS gateways. Last error: ${errors[errors.length - 1] || 'Unknown error'}`,
    );
  }

  /**
   * Check if URL is reachable
   */
  static async isReachable(url: string): Promise<boolean> {
    try {
      const resolvedUrl = this.resolveUrl(url);
      const response = await axios.head(resolvedUrl, {
        timeout: 5000,
        validateStatus: (status) => status === 200,
      });
      return response.status === 200;
    } catch {
      return false;
    }
  }
}
