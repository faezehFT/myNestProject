import {Module} from '@nestjs/common';
import {AppController} from './app.controller';
import {AppService} from './app.service';
import {UserModule} from './users/user.module';
import {APP_INTERCEPTOR} from "@nestjs/core";
import {TransformInterceptor} from "./users/interceptor/transform.interceptor";

@Module({
    imports: [UserModule],
    controllers: [AppController],
    providers: [
        AppService,
        {
            provide: APP_INTERCEPTOR,
            useClass: TransformInterceptor
        }
    ],
})
export class AppModule {
}
