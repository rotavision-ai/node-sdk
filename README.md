# @rotavision/sdk

Official Node.js SDK for [Rotavision](https://rotavision.com) AI Trust Infrastructure.

## Installation

```bash
npm install @rotavision/sdk
```

## Quick Start

```typescript
import { Rotavision } from '@rotavision/sdk';

const client = new Rotavision({ apiKey: 'rv_...' });

// Analyze for bias (Vishwas)
const result = await client.vishwas.analyze({
  text: 'Loan application response...',
  demographics: ['caste', 'gender', 'region']
});
console.log(result.biasScore);

// Monitor AI output (Guardian)
const result = await client.guardian.monitor({
  prompt: 'What is the RBI repo rate?',
  response: 'The RBI repo rate is 6.5%...',
  checks: ['hallucination', 'factuality']
});
console.log(result.status);

// Proxy through sovereign gateway (Sankalp)
const result = await client.sankalp.proxy({
  provider: 'openai',
  model: 'gpt-4',
  messages: [{ role: 'user', content: '...' }],
  compliance: { dataResidency: 'india', piiRedaction: true }
});
```

## Products

| Product | Description |
|---------|-------------|
| **Vishwas** | Trust, Fairness & Explainability |
| **Guardian** | AI Reliability Monitoring |
| **Dastavez** | Document AI + Browser Agents |
| **Sankalp** | Sovereign AI Gateway |
| **Orchestrate** | Multi-Agent Platform |
| **Gati** | Fleet & Mobility Intelligence |

## Documentation

- [API Reference](https://rotavision.com/docs/api/)
- [SDK Documentation](https://rotavision.com/docs/sdks/)
- [Integration Guides](https://rotavision.com/integrations/)

## Requirements

- Node.js 18+
- API key from [Rotavision](https://rotavision.com/contact/)

## License

Apache 2.0 - See [LICENSE](LICENSE) for details.
