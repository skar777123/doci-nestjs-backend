import { Body, Controller, Get, Param, Patch, Post } from '@nestjs/common';
import { FacultyService } from './faculty.service';
import { facultyDto } from './faculty.dto';
import mongoose from 'mongoose';

@Controller('faculty')
export class FacultyController {
  constructor(private facultyService: FacultyService) {}

  @Get()
  async getFacultyData() {
    const data = await this.facultyService.getFaculty();
    return data;
  }

  @Post('data')
  async createFacultyData(@Body() createDto: facultyDto) {
    const data = await this.facultyService.createFaculty(createDto);
    return data;
  }

  //for admin
  @Patch('update/:id')
  async updateFacultyData(
    @Param('id') id: mongoose.Schema.Types.ObjectId,
    @Body() Dto: facultyDto,
  ) {
    const data = await this.facultyService.updatedFaculty(id, Dto);
    return data;
  }
}
