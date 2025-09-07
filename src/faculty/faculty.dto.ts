import mongoose from 'mongoose';

export class facultyDto {
  name?: string;
  designation?: string;
  qualification?: string;
  yofExp?: string;
  achievements?: string;
  subjects?: mongoose.Schema.Types.Array;
  contact?: string;
  photo1?: string;
  photo2?: string;
  password: string;
}
