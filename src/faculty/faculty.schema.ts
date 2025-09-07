import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import mongoose from 'mongoose';

@Schema()
export class Faculty {
  @Prop()
  name: string;

  @Prop()
  designation: String;

  @Prop()
  qualification: string;

  @Prop()
  yofExp: string;

  @Prop()
  achievements: string;

  @Prop()
  subjects: mongoose.Schema.Types.Array;

  @Prop()
  contact: string;

  @Prop()
  photo1: string;

  @Prop()
  photo2: string;

  @Prop()
  password: string;
}

export const FacultySchema = SchemaFactory.createForClass(Faculty);
