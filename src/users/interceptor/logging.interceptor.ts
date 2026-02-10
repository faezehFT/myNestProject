import {CallHandler, ExecutionContext, Injectable, NestInterceptor} from "@nestjs/common";
import {Observable, tap} from "rxjs";

@Injectable()
export class UserInterceptor implements NestInterceptor {
    intercept(context: ExecutionContext, next: CallHandler<any>): Observable<any> | Promise<Observable<any>> {
        const start=Date.now();
        console.log(`first time`);

        const req = context.switchToHttp().getRequest();

        return next.handle().pipe(
            tap(() => {
                const ms = Date.now() - start;
                console.log(`[Time] ${req.method} ${req.url} -> ${ms}ms`);
            }),
        );
    }
}