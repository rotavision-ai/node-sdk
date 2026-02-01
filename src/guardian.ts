/**
 * Guardian - AI Reliability Monitoring API.
 */

import type { Rotavision } from './client';
import type { MonitorOptions, MonitorResult } from './types';

export class Guardian {
  constructor(private readonly client: Rotavision) {}

  async monitor(options: MonitorOptions): Promise<MonitorResult> {
    throw new Error('Coming soon. Contact developers@rotavision.com');
  }

  async detect(options: {
    modelEndpoint: string;
    testSuite?: string;
    domains?: string[];
  }): Promise<Record<string, unknown>> {
    throw new Error('Coming soon. Contact developers@rotavision.com');
  }

  async alerts(options?: {
    modelId?: string;
    severity?: string;
    limit?: number;
  }): Promise<Record<string, unknown>> {
    throw new Error('Coming soon. Contact developers@rotavision.com');
  }
}
