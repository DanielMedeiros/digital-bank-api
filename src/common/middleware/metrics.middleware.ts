import { Injectable, NestMiddleware } from '@nestjs/common';
import {
  requestDurationHistogram,
  httpCounter,
} from '@/modules/metrics/metrics.service';

@Injectable()
export class MetricsMiddleware implements NestMiddleware {
  use(req: any, res: any, next: () => void) {
    const start = Date.now();

    res.on('finish', () => {
      const duration = Date.now() - start;

      httpCounter.inc({
        method: req.method,
        route: req.route?.path || req.url,
        status_code: res.statusCode,
      });

      requestDurationHistogram.observe(duration);
    });

    next();
  }
}
