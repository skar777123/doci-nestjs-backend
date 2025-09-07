import mongoose from "mongoose";

export class courseDto {
  name: string;
  description: string;
  credits: string;
  semester: string;
  capacity: string;
  subjects: mongoose.Schema.Types.Array;
  eligibility: string;
}
