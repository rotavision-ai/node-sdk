/**
 * Dastavez - Document AI + Browser Agents API.
 */

import type { Rotavision } from './client';
import type { ExtractOptions, ExtractResult } from './types';

export class Dastavez {
  constructor(private readonly client: Rotavision) {}

  async extract(options: ExtractOptions): Promise<ExtractResult> {
    throw new Error('Coming soon. Contact developers@rotavision.com');
  }

  async ocr(options: {
    image: string | Buffer;
    languages?: string[];
    outputFormat?: 'text' | 'blocks' | 'hocr';
  }): Promise<Record<string, unknown>> {
    throw new Error('Coming soon. Contact developers@rotavision.com');
  }

  async agent(options: {
    task: string;
    url?: string;
    context?: Record<string, unknown>;
    maxSteps?: number;
  }): Promise<Record<string, unknown>> {
    throw new Error('Coming soon. Contact developers@rotavision.com');
  }
}
