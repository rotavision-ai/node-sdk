/**
 * Gati - Fleet & Mobility Intelligence API.
 */

import type { Rotavision } from './client';
import type { OptimizeOptions, OptimizeResult } from './types';

export class Gati {
  constructor(private readonly client: Rotavision) {}

  async optimize(options: OptimizeOptions): Promise<OptimizeResult> {
    throw new Error('Coming soon. Contact developers@rotavision.com');
  }

  async predict(options: {
    fleetId: string;
    metric: 'demand' | 'maintenance' | 'charging';
    horizon?: '1d' | '7d' | '30d';
  }): Promise<Record<string, unknown>> {
    throw new Error('Coming soon. Contact developers@rotavision.com');
  }

  async fleet(fleetId: string): Promise<Record<string, unknown>> {
    throw new Error('Coming soon. Contact developers@rotavision.com');
  }
}
