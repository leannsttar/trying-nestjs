import { ArgumentMetadata, HttpException, HttpStatus, Injectable, PipeTransform } from '@nestjs/common';

@Injectable()
export class ValidateuserPipe implements PipeTransform {
  transform(value: any, metadata: ArgumentMetadata) {
    console.log('value', value);

    const ageNumber = parseInt(value.age.toString());

    if (isNaN(ageNumber) || ageNumber <= 0) {
      throw new HttpException('Age must be a positive number', HttpStatus.BAD_REQUEST);
    }
    return {...value, age: ageNumber};
  }
}
