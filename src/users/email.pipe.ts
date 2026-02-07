import {ArgumentMetadata, BadRequestException, Injectable, PipeTransform} from "@nestjs/common";

@Injectable()

export class EmailPipe implements PipeTransform {

    private readonly emailRegexp =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/i;

    transform(value: any) {
        if (typeof value !== 'string') {
            throw new BadRequestException('email must be a string');
        }

        const email = value.trim();

        if (this.emailRegexp.test(email)) {
            return email;
        }

        throw new BadRequestException('invalid email');
    }
}

