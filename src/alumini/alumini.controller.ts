import { Body, Controller, Get, Param, Patch, Post } from '@nestjs/common';
import { AluminiService } from './alumini.service';
import { AluminiDto } from './alumini.dto';
import mongoose from 'mongoose';

@Controller('alumini')
export class AluminiController {
  constructor(private aluminiService: AluminiService) {}

  @Get()
  async getAlumni() {
    const data = await this.aluminiService.getAlumini();
    return data;
  }

  @Post('create')
  async createAlumini(@Body() aluminiDto: AluminiDto) {
    const data = await this.aluminiService.CreateAlumni(aluminiDto);
    return data;
  }

  //for Admin
  @Patch('update/:id')
  async updateAlumni(
    @Param('id') id: mongoose.Schema.Types.ObjectId,
    @Body() aluminiDto: AluminiDto,
  ) {
    const data = await this.aluminiService.updateAlumini(id, aluminiDto);
    return data;
  }
}
