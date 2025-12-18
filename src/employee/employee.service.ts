import {
  Injectable,
  BadRequestException,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Employee } from './entities/employee.entity';
import { CreateEmployeeDto } from './dto/create-employee.dto';
import { ObjectId } from 'mongodb';

@Injectable()
export class EmployeeService {
  constructor(
    @InjectRepository(Employee)
    private readonly employeeRepository: Repository<Employee>,
  ) {}

  // Créer un employé
  async create(createEmployeeDto: CreateEmployeeDto): Promise<Employee> {
    // Validation : startTime < endTime
    if (
      new Date(createEmployeeDto.startTime) >=
      new Date(createEmployeeDto.endTime)
    ) {
      throw new BadRequestException('Start time must be before end time');
    }

    const employee = this.employeeRepository.create(createEmployeeDto);
    return this.employeeRepository.save(employee);
  }

  // Récupérer tous les employés
  findAll(): Promise<Employee[]> {
    return this.employeeRepository.find();
  }

  // Récupérer un employé par ID
  async findOne(id: string): Promise<Employee> {
    let objectId: ObjectId;
    try {
      objectId = new ObjectId(id);
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (error) {
      throw new BadRequestException('Invalid employee ID format');
    }

    const employee = await this.employeeRepository.findOne({
      where: { _id: objectId },
    });

    if (!employee) {
      throw new NotFoundException(`Employee with ID ${id} not found`);
    }
    return employee;
  }

  // Mettre à jour un employé
  async update(
    id: string,
    updateData: Partial<CreateEmployeeDto>,
  ): Promise<Employee> {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const employee = await this.findOne(id);

    // Validation des dates
    if (
      updateData.startTime &&
      updateData.endTime &&
      new Date(updateData.startTime) >= new Date(updateData.endTime)
    ) {
      throw new BadRequestException('Start time must be before end time');
    }

    await this.employeeRepository.update({ _id: new ObjectId(id) }, updateData);
    return this.findOne(id); // retourne l’employé mis à jour
  }

  // Supprimer un employé
  async remove(id: string): Promise<void> {
    const result = await this.employeeRepository.delete({
      _id: new ObjectId(id),
    });
    if (result.affected === 0) {
      throw new NotFoundException(`Employee with ID ${id} not found`);
    }
  }

  // Calculer le nombre d’heures travaillées
  async calculateWorkedHours(id: string): Promise<number> {
    const employee = await this.findOne(id);

    if (!employee.startTime || !employee.endTime) {
      throw new BadRequestException('Employee startTime or endTime is missing');
    }

    const start = new Date(employee.startTime);
    const end = new Date(employee.endTime);

    const diffMs = end.getTime() - start.getTime();

    if (diffMs < 0) {
      throw new BadRequestException('End time is before start time');
    }

    return diffMs / (1000 * 60 * 60); // conversion en heures
  }

  // Calculer le salaire
  async calculateSalary(id: string): Promise<number> {
    const hours = await this.calculateWorkedHours(id);
    const employee = await this.findOne(id);
    return hours * employee.hourlyRate;
  }

  // Calculer l’impôt à payer
  async calculateTax(id: string): Promise<number> {
    const salary = await this.calculateSalary(id);
    return salary * 0.09; // 9% d’impôt
  }
}
