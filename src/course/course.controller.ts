import { Body, Controller, Get, Param, Patch, Post } from '@nestjs/common';
import { CourseService } from './course.service';
import { courseDto } from './course.dto';
import mongoose from 'mongoose';

@Controller('course')
export class CourseController {
  constructor(private courseService: CourseService) {}

  @Get()
  async getCourse() {
    const data = await this.courseService.getCourse();
    return data;
  }

  @Post('create')
  async createCourse(@Body() dto: courseDto) {
    const data = await this.courseService.createCourse(dto);
    return data;
  }

  @Patch('update/:id')
  async updateCourse(
    @Param('id') id: mongoose.Schema.Types.Array,
    @Body() dto: courseDto,
  ) {
    const data = await this.courseService.updateCourse(id, dto);
    return data;
  }
}
