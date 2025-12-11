import { Injectable } from '@nestjs/common';
import PrismaPkg from '@prisma/client';
const { PrismaClient } = PrismaPkg;

@Injectable()
export class BlogService {
    private prisma = new PrismaClient();

  getAll() {
    return this.prisma.blog.findMany({
    orderBy: { id: 'desc' }
    });
  }

  create(data: any) {
    return this.prisma.blog.create({ data });
  }

  getOne(id: number) {
    return this.prisma.blog.findUnique({ where: { id } });
  }

  update(id: number, data: any) {
    return this.prisma.blog.update({ where: { id }, data });
  }

  delete(id: number) {
    return this.prisma.blog.delete({ where: { id } });
  }
}
