import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { BorrowStatus } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service.js';
import { UpdateBorrowRequestDto } from './dto/update-borrow-request.dto.js';
import { calculateFine } from './fine-calculator.js';

export const DEFAULT_FINE_RATE_PER_DAY = 1;

@Injectable()
export class BorrowRequestsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(userId: number, bookId: number) {
    const readingListItem = await this.prisma.readingListItem.findUnique({
      where: { userId_bookId: { userId, bookId } },
      include: { book: true },
    });

    if (!readingListItem) {
      throw new BadRequestException('The book must be in your reading list.');
    }

    const { book } = readingListItem;
    return this.prisma.borrowRequest.create({
      data: {
        userId,
        bookId,
        bookTitle: book.title,
        bookAuthor: book.author,
      },
    });
  }

  findAll() {
    return this.prisma.borrowRequest.findMany({
      include: {
        user: { select: { id: true, email: true } },
      },
      orderBy: { id: 'desc' },
    });
  }

  async update(id: number, dto: UpdateBorrowRequestDto) {
    const request = await this.prisma.borrowRequest.findUnique({
      where: { id },
    });
    if (!request) {
      throw new NotFoundException('Borrow request not found.');
    }

    const dueDate = dto.dueDate ? new Date(dto.dueDate) : request.dueDate;
    const returned = dto.status === BorrowStatus.RETURNED;
    const returnDate = returned ? new Date() : null;
    const fineAmount =
      returnDate && dueDate
        ? calculateFine(dueDate, returnDate, DEFAULT_FINE_RATE_PER_DAY)
        : 0;

    return this.prisma.borrowRequest.update({
      where: { id },
      data: {
        status: dto.status,
        ...(dto.dueDate ? { dueDate: new Date(dto.dueDate) } : {}),
        ...(returned ? { returnDate, fineAmount } : {}),
      },
    });
  }
}
