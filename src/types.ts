/**
 * Type definitions for Rotavision SDK.
 */

export interface RotavisionOptions {
  /** Your Rotavision API key (rv_live_... or rv_test_...) */
  apiKey: string;
  /** Custom API base URL (optional) */
  baseUrl?: string;
  /** Request timeout in milliseconds (default: 30000) */
  timeout?: number;
}

// Vishwas types
export interface AnalyzeOptions {
  /** Text or model output to analyze */
  text: string;
  /** Business context (lending_decision, hiring, insurance, education) */
  context?: string;
  /** Demographic dimensions to check */
  demographics?: ('caste' | 'religion' | 'region' | 'gender' | 'language' | 'age')[];
  /** Your model identifier for tracking */
  modelId?: string;
  /** Bias detection threshold (0-1, default: 0.7) */
  threshold?: number;
}

export interface AnalyzeResult {
  id: string;
  biasDetected: boolean;
  biasScore: number;
  dimensions: Record<string, { score: number; detected: boolean; evidence?: string[] }>;
  recommendation: string;
  createdAt: string;
}

// Guardian types
export interface MonitorOptions {
  /** The input prompt */
  prompt: string;
  /** The model's response */
  response: string;
  /** Model identifier */
  model?: string;
  /** Checks to run */
  checks?: ('hallucination' | 'factuality' | 'drift' | 'sandbagging')[];
  /** Ground truth for factuality check */
  groundTruth?: string;
  /** Session identifier */
  sessionId?: string;
}

export interface MonitorResult {
  id: string;
  status: 'pass' | 'fail' | 'warning';
  checks: Record<string, { detected: boolean; confidence: number }>;
  latencyMs: number;
  createdAt: string;
}

// Dastavez types
export interface ExtractOptions {
  /** Document as base64 string or Buffer */
  document: string | Buffer;
  /** Document type */
  documentType?: 'aadhaar' | 'pan' | 'driving_license' | 'invoice' | 'form' | string;
  /** Fields to extract */
  extractFields?: string[];
  /** Expected language or "auto" */
  language?: string;
  /** Mask PII in response */
  maskPii?: boolean;
}

export interface ExtractResult {
  id: string;
  documentType: string;
  languageDetected: string;
  fields: Record<string, unknown>;
  confidence: number;
  processingTimeMs: number;
}

// Sankalp types
export interface ProxyOptions {
  /** AI provider */
  provider: 'openai' | 'anthropic' | 'google' | 'sarvam' | 'krutrim' | string;
  /** Model identifier */
  model: string;
  /** Chat messages */
  messages: Array<{ role: 'system' | 'user' | 'assistant'; content: string }>;
  /** Compliance settings */
  compliance?: {
    dataResidency?: 'india' | 'global';
    piiRedaction?: boolean;
    auditLog?: boolean;
  };
}

export interface ProxyResult {
  id: string;
  response: {
    content: string;
    model: string;
    usage: { promptTokens: number; completionTokens: number };
  };
  compliance: {
    dataResidency: string;
    piiRedacted: boolean;
    auditId: string;
  };
  latencyMs: number;
}

// Orchestrate types
export interface RunOptions {
  /** Workflow identifier */
  workflow: string;
  /** Workflow input */
  input: Record<string, unknown>;
  /** Agents to invoke */
  agents?: string[];
  /** Trust Cascade settings */
  trustCascade?: {
    stakes?: 'low' | 'medium' | 'high';
    escalationThreshold?: number;
  };
}

export interface RunResult {
  id: string;
  status: 'completed' | 'failed' | 'escalated';
  output: Record<string, unknown>;
  trace: {
    agentsInvoked: string[];
    escalated: boolean;
    totalSteps: number;
  };
  executionTimeMs: number;
}

// Gati types
export interface OptimizeOptions {
  /** Fleet identifier */
  fleetId: string;
  /** Vehicle IDs */
  vehicles: string[];
  /** Deliveries */
  deliveries: Array<{
    id: string;
    location: { lat: number; lng: number };
    timeWindow?: [string, string];
    priority?: 'low' | 'medium' | 'high';
  }>;
  /** Constraints */
  constraints?: {
    maxDistanceKm?: number;
    vehicleCapacity?: number;
    avoidTolls?: boolean;
  };
}

export interface OptimizeResult {
  id: string;
  routes: Array<{
    vehicleId: string;
    stops: string[];
    distanceKm: number;
    etaMinutes: number;
  }>;
  optimizationScore: number;
  estimatedSavings: {
    distanceKm: number;
    timeMinutes: number;
    fuelLiters: number;
  };
}
