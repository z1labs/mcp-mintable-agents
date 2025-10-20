/**
 * Standard metadata interface for AI Agent NFTs
 * Following OpenSea metadata standards with extensions for AI models
 */
export interface IAgentMetadata {
  // Standard NFT metadata
  name: string;
  description: string;
  image?: string;
  external_url?: string;
  animation_url?: string;

  // AI Agent specific metadata
  model_hash: string;          // SHA-256 hash of model weights
  weights_url: string;          // IPFS/Arweave/S3 URL to weights
  version: string;              // Semver version (e.g., "1.0.0")

  // Optional agent properties
  capabilities?: string[];      // e.g., ["text-generation", "code-completion"]
  model_type?: string;          // e.g., "transformer", "diffusion", "llm"
  model_architecture?: string;  // e.g., "GPT-3", "BERT", "CLIP"
  framework?: string;           // e.g., "pytorch", "tensorflow", "jax"
  parameters?: number;          // Model size (e.g., 7000000000 for 7B)
  license?: string;             // e.g., "MIT", "Apache-2.0", "GPL-3.0"

  // Training info (optional)
  training_data?: string;
  training_date?: string;
  fine_tuned_from?: string;

  // OpenSea attributes
  attributes?: Array<{
    trait_type: string;
    value: string | number;
    display_type?: 'number' | 'boost_number' | 'boost_percentage' | 'date';
  }>;

  // Background for OpenSea
  background_color?: string;    // Hex color without #

  // Additional metadata
  [key: string]: any;
}

/**
 * Metadata validation result
 */
export interface IMetadataValidationResult {
  valid: boolean;
  errors: string[];
  warnings?: string[];
  metadata?: IAgentMetadata;
}

/**
 * Agent info from smart contract
 */
export interface IAgentContractInfo {
  owner: string;
  systemWallet: string;
  modelHash: string;
  weightsUrl: string;
  metadataUri: string;
  version: string;
}
