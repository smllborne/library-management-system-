import { BadRequestException, Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class ReadingListService {
  constructor(private prisma: PrismaService) {}

  async merge(userId: number, bookIds: number[]) {
    const uniqueBookIds = [...new Set(bookIds)];
    const books = await this.prisma.book.findMany({
      where: { id: { in: uniqueBookIds } },
      select: { id: true },
    });

    if (books.length !== uniqueBookIds.length) {
      throw new BadRequestException('One or more books do not exist.');
    }

    if (uniqueBookIds.length) {
      await this.prisma.readingListItem.createMany({
        data: uniqueBookIds.map((bookId) => ({ userId, bookId })),
        skipDuplicates: true,
      });
    }

    const items = await this.prisma.readingListItem.findMany({
      where: { userId },
      include: { book: { include: { genre: true } } },
      orderBy: { createdAt: 'asc' },
    });

    return items.map(({ book }) => book);
  }
}
