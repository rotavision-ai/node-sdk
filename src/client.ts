/**
 * Main Rotavision client.
 */

import { Vishwas } from './vishwas';
import { Guardian } from './guardian';
import { Dastavez } from './dastavez';
import { Sankalp } from './sankalp';
import { Orchestrate } from './orchestrate';
import { Gati } from './gati';
import type { RotavisionOptions } from './types';

/**
 * Main client for Rotavision AI Trust Infrastructure.
 *
 * @example
 * ```typescript
 * import { Rotavision } from '@rotavision/sdk';
 *
 * const client = new Rotavision({ apiKey: 'rv_...' });
 *
 * const result = await client.vishwas.analyze({
 *   text: 'Loan application response...',
 *   demographics: ['caste', 'gender']
 * });
 * ```
 */
export class Rotavision {
  private readonly apiKey: string;
  private readonly baseUrl: string;
  private readonly timeout: number;

  public readonly vishwas: Vishwas;
  public readonly guardian: Guardian;
  public readonly dastavez: Dastavez;
  public readonly sankalp: Sankalp;
  public readonly orchestrate: Orchestrate;
  public readonly gati: Gati;

  constructor(options: RotavisionOptions) {
    this.apiKey = options.apiKey;
    this.baseUrl = options.baseUrl ?? 'https://api.rotavision.com';
    this.timeout = options.timeout ?? 30000;

    // Initialize product clients
    this.vishwas = new Vishwas(this);
    this.guardian = new Guardian(this);
    this.dastavez = new Dastavez(this);
    this.sankalp = new Sankalp(this);
    this.orchestrate = new Orchestrate(this);
    this.gati = new Gati(this);
  }

  /**
   * Make an API request.
   * @internal
   */
  async request<T>(path: string, options: RequestInit = {}): Promise<T> {
    const url = `${this.baseUrl}${path}`;
    const response = await fetch(url, {
      ...options,
      headers: {
        'Authorization': `Bearer ${this.apiKey}`,
        'Content-Type': 'application/json',
        ...options.headers,
      },
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error?.message ?? 'API request failed');
    }

    return response.json();
  }
}
