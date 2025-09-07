import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Faculty } from './faculty.schema';
import { Model } from 'mongoose';

@Injectable()
export class FacultyService {
  constructor(
    @InjectModel(Faculty.name) private facultyModel: Model<Faculty>,
  ) {}

  async getFaculty() {
    const data = this.facultyModel.find();
    return data;
  }

  async createFaculty(createDto) {
    const data = this.facultyModel.create(createDto);
    return data;
  }

  async updatedFaculty(id, Dto) {
    const data = this.facultyModel.findByIdAndUpdate(id, Dto);
    return data;
  }
}
