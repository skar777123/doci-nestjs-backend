import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Course } from './course.schema';
import { Model } from 'mongoose';

@Injectable()
export class CourseService {
  constructor(@InjectModel(Course.name) private courseModel: Model<Course>) {}

  async getCourse() {
    const data = await this.courseModel.find();
    return data;
  }

  async createCourse(dto) {
    const data = await this.courseModel.create(dto);
    return data;
  }

  //for admin
  async updateCourse(id, dto) {
    const data = await this.courseModel.findByIdAndUpdate(id, dto);
    return data;
  }
}
