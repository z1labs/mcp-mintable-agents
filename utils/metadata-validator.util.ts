import { Logger } from '@nestjs/common';
import { IAgentMetadata, IMetadataValidationResult } from '../interfaces/agent-metadata.interface';

/**
 * Validates AI Agent metadata structure
 */
export class MetadataValidator {
  private static readonly logger = new Logger(MetadataValidator.name);

  /**
   * Validate agent metadata
   */
  static validate(metadata: any): IMetadataValidationResult {
    const errors: string[] = [];
    const warnings: string[] = [];

    // Check if metadata is an object
    if (!metadata || typeof metadata !== 'object') {
      errors.push('❌ Metadata must be a valid JSON object');
      return { valid: false, errors, warnings: undefined, metadata: undefined };
    }

    // Check required fields
    if (!metadata.name) {
      errors.push('❌ Field "name" is required');
    } else if (typeof metadata.name !== 'string') {
      errors.push('❌ Field "name" must be a string');
    } else if (metadata.name.trim().length === 0) {
      errors.push('❌ Field "name" cannot be empty');
    }

    if (!metadata.description) {
      errors.push('❌ Field "description" is required');
    } else if (typeof metadata.description !== 'string') {
      errors.push('❌ Field "description" must be a string');
    } else if (metadata.description.trim().length === 0) {
      errors.push('❌ Field "description" cannot be empty');
    }

    if (!metadata.model_hash) {
      errors.push('❌ Field "model_hash" is required (format: "sha256:abcdef...")');
    } else if (typeof metadata.model_hash !== 'string') {
      errors.push('❌ Field "model_hash" must be a string');
    }

    if (!metadata.weights_url) {
      errors.push('❌ Field "weights_url" is required (IPFS, Arweave, or HTTPS URL)');
    } else if (typeof metadata.weights_url !== 'string') {
      errors.push('❌ Field "weights_url" must be a string');
    }

    if (!metadata.version) {
      errors.push('❌ Field "version" is required (format: "1.0.0")');
    } else if (typeof metadata.version !== 'string') {
      errors.push('❌ Field "version" must be a string');
    }

    // Validate version format (semver)
    if (metadata.version && !this.isValidSemver(metadata.version)) {
      errors.push(`⚠️  Field "version" must follow semantic versioning (e.g., "1.0.0"). Current value: "${metadata.version}"`);
    }

    // Validate model_hash format (should start with hash type)
    if (metadata.model_hash && !this.isValidHash(metadata.model_hash)) {
      errors.push(`⚠️  Field "model_hash" must be in format "algorithm:hash" (e.g., "sha256:abc123..."). Current value: "${metadata.model_hash}"`);
    }

    // Validate URLs
    if (metadata.weights_url && !this.isValidUrl(metadata.weights_url)) {
      errors.push(`❌ Field "weights_url" must be a valid URL (https://, ipfs://, or ar://). Current value: "${metadata.weights_url}"`);
    }

    if (metadata.image && !this.isValidUrl(metadata.image)) {
      warnings.push(`⚠️  Field "image" should be a valid URL. Current value: "${metadata.image}"`);
    }

    // Check optional fields
    if (metadata.attributes && !Array.isArray(metadata.attributes)) {
      warnings.push('attributes should be an array');
    }

    if (metadata.capabilities && !Array.isArray(metadata.capabilities)) {
      warnings.push('capabilities should be an array');
    }

    // Check for recommended fields
    if (!metadata.image) {
      warnings.push('Recommended field "image" is missing (for better NFT display)');
    }

    if (!metadata.capabilities || metadata.capabilities.length === 0) {
      warnings.push('Recommended field "capabilities" is missing');
    }

    if (!metadata.license) {
      warnings.push('Recommended field "license" is missing');
    }

    return {
      valid: errors.length === 0,
      errors,
      warnings: warnings.length > 0 ? warnings : undefined,
      metadata: errors.length === 0 ? (metadata as IAgentMetadata) : undefined,
    };
  }

  /**
   * Check if string is valid semver
   */
  private static isValidSemver(version: string): boolean {
    const semverRegex = /^\d+\.\d+\.\d+(-[\w.]+)?(\+[\w.]+)?$/;
    return semverRegex.test(version);
  }

  /**
   * Check if hash has valid format
   */
  private static isValidHash(hash: string): boolean {
    // Should be in format "algorithm:hexstring"
    const hashRegex = /^(sha256|sha512|md5|blake2b|blake3):[a-fA-F0-9]{32,}$/;
    return hashRegex.test(hash);
  }

  /**
   * Check if URL is valid
   */
  private static isValidUrl(url: string): boolean {
    try {
      const parsed = new URL(url);
      // Allow http, https, ipfs, ar (Arweave), s3
      return ['http:', 'https:', 'ipfs:', 'ar:'].includes(parsed.protocol);
    } catch {
      // If URL parsing fails, check if it's an IPFS hash
      return url.startsWith('ipfs://') || url.startsWith('ar://');
    }
  }

  /**
   * Generate example metadata template
   */
  static getExampleTemplate(): IAgentMetadata {
    return {
      name: 'My AI Agent',
      description: 'A powerful AI agent trained for specific tasks',
      image: 'ipfs://QmYourImageHash/agent-avatar.png',
      external_url: 'https://yourwebsite.com/agent/1',

      // AI-specific fields
      model_hash: 'sha256:abcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890',
      weights_url: 'ipfs://QmYourWeightsHash/model-weights.safetensors',
      version: '1.0.0',

      // Optional metadata
      capabilities: ['text-generation', 'code-completion', 'question-answering'],
      model_type: 'transformer',
      model_architecture: 'GPT-3',
      framework: 'pytorch',
      parameters: 7000000000, // 7B parameters
      license: 'MIT',

      training_data: 'Custom dataset + OpenWebText',
      training_date: '2025-09-01',

      // OpenSea attributes
      attributes: [
        {
          trait_type: 'Model Size',
          value: '7B',
        },
        {
          trait_type: 'Framework',
          value: 'PyTorch',
        },
        {
          trait_type: 'License',
          value: 'MIT',
        },
        {
          trait_type: 'Training Date',
          value: '2025-09-01',
          display_type: 'date',
        },
      ],

      background_color: '1a1a2e',
    };
  }
}
