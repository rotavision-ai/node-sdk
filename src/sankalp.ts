/**
 * Sankalp - Sovereign AI Gateway API.
 */

import type { Rotavision } from './client';
import type { ProxyOptions, ProxyResult } from './types';

export class Sankalp {
  constructor(private readonly client: Rotavision) {}

  async proxy(options: ProxyOptions): Promise<ProxyResult> {
    throw new Error('Coming soon. Contact developers@rotavision.com');
  }

  async audit(options?: {
    startDate?: string;
    endDate?: string;
    provider?: string;
    limit?: number;
  }): Promise<Record<string, unknown>> {
    throw new Error('Coming soon. Contact developers@rotavision.com');
  }

  async comply(options: {
    request: Record<string, unknown>;
    regulations?: string[];
  }): Promise<Record<string, unknown>> {
    throw new Error('Coming soon. Contact developers@rotavision.com');
  }
}
