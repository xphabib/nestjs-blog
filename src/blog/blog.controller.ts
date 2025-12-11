import { Controller, Get, Post, Body, Param, Render, Redirect } from '@nestjs/common';
import { BlogService } from './blog.service';

@Controller('blog')
export class BlogController {
  constructor(private blogService: BlogService) {}

  @Get()
  @Render('blog/index')
  async index() {
    const blogs = await this.blogService.getAll();
    return { blogs };
  }

  // VIEW: Create form
  @Get('create')
  @Render('blog/create')
  createForm() {
    return {};
  }

  // CREATE
  @Post('create')
  @Redirect('/blog')
  create(@Body() body: any) {
    return this.blogService.create(body);
  }

  // VIEW: Edit form
  @Get('edit/:id')
  @Render('blog/edit')
  async editForm(@Param('id') id: string) {
    const blog = await this.blogService.getOne(Number(id));
    return { blog };
  }

  // UPDATE
  @Post('edit/:id')
  @Redirect('/blog')
  update(@Param('id') id: string, @Body() body: any) {
    return this.blogService.update(Number(id), body);
  }

  // DELETE
  @Get('delete/:id')
  @Redirect('/blog')
  delete(@Param('id') id: string) {
    return this.blogService.delete(Number(id));
  }
}
