import { IsNotEmpty, IsDate, IsNumber } from 'class-validator';

export class CreateEmployeeDto {
  @IsNotEmpty()
  startTime: Date;

  @IsNotEmpty()
  endTime: Date;

  @IsNumber()
  hourlyRate: number;
}
