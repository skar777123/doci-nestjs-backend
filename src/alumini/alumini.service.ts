import { Injectable } from '@nestjs/common';
import { Alumini } from './alumini.schema';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

@Injectable()
export class AluminiService {
  constructor(
    @InjectModel(Alumini.name) private aluminiModel: Model<Alumini>,
  ) {}

  async CreateAlumni(dto) {
    const data = await this.aluminiModel.create(dto);
    return data;
  }

  async getAlumini() {
    const data = await this.aluminiModel.find();
    return data;
  }

  //for Admin
  async updateAlumini(id,dto){
    const data = await this.aluminiModel.findByIdAndUpdate(id,dto);
    return data;
  }
}
