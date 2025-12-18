import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Body,
} from '@nestjs/common';
import { EmployeeService } from './employee.service';
import { CreateEmployeeDto } from './dto/create-employee.dto';

@Controller('employee')
export class EmployeeController {
  constructor(private readonly employeeService: EmployeeService) {}

  @Post()
  create(@Body() createEmployeeDto: CreateEmployeeDto) {
    return this.employeeService.create(createEmployeeDto);
  }

  @Get()
  findAll() {
    return this.employeeService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.employeeService.findOne(id);
  }

  @Put(':id')
  update(
    @Param('id') id: string,
    @Body() updateData: Partial<CreateEmployeeDto>,
  ) {
    return this.employeeService.update(id, updateData);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.employeeService.remove(id);
  }

  @Get(':id/worked-hours')
  calculateWorkedHours(@Param('id') id: string) {
    return this.employeeService.calculateWorkedHours(id);
  }

  @Get(':id/salary')
  calculateSalary(@Param('id') id: string) {
    return this.employeeService.calculateSalary(id);
  }

  @Get(':id/tax')
  calculateTax(@Param('id') id: string) {
    return this.employeeService.calculateTax(id);
  }
}
