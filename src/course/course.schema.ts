import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import mongoose from 'mongoose';

@Schema()
export class Course {
  @Prop()
  name: string;

  @Prop()
  description: string;

  @Prop()
  credits: string;

  @Prop()
  semester: string;

  @Prop()
  capacity: string;

  @Prop()
  subjects: mongoose.Schema.Types.Array;

  @Prop()
  eligibility: string;
}

export const CourseSchema = SchemaFactory.createForClass(Course);
