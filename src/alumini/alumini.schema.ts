import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import mongoose from 'mongoose';

@Schema()
export class Alumini {
  @Prop()
  firstName: string;

  @Prop()
  lastName: string;

  @Prop()
  mail: string;

  @Prop()
  graduationYear: Number;

  @Prop()
  degree: string;

  @Prop()
  currentEmployer: string;

  @Prop()
  jobTitle: string;

  @Prop()
  linkedIn: string;

  @Prop()
  password: string;
}

export const AluminiSchema = SchemaFactory.createForClass(Alumini);
