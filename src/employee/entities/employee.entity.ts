import { Entity, ObjectIdColumn, Column } from 'typeorm';
import { ObjectId } from 'mongodb';

@Entity()
export class Employee {
  @ObjectIdColumn()
  _id: ObjectId; // <-- obligatoire pour MongoDB

  @Column()
  startTime: Date;

  @Column()
  endTime: Date;

  @Column()
  hourlyRate: number;


  get id(): string {
    return this._id.toHexString();
  }
}
