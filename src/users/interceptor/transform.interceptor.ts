import {
    CallHandler,
    ExecutionContext,
    Injectable,
    NestInterceptor,
} from '@nestjs/common';
import {Observable, map} from 'rxjs';

@Injectable()
export class TransformInterceptor implements NestInterceptor {
    intercept(_: ExecutionContext, next: CallHandler): Observable<any> {
        return next.handle().pipe(
            map((data) => {
                if (typeof data === 'string') {
                    return {
                        success: true,
                        data: {message: data},
                    };
                }
                return {
                    success: true,
                    data,
                };
            }),
        );
    }
}