import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { BookingStatus } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateBookingDto } from './dto/create-booking.dto.js';

@Injectable()
export class BookingsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(userId: number, dto: CreateBookingDto) {
    const startTime = new Date(dto.startTime);
    const endTime = new Date(dto.endTime);
    if (startTime >= endTime) {
      throw new BadRequestException('Booking end time must be after start time.');
    }

    const space = await this.prisma.space.findUnique({
      where: { id: dto.spaceId },
      select: { id: true },
    });
    if (!space) {
      throw new NotFoundException('Space not found.');
    }

    const conflict = await this.prisma.booking.findFirst({
      where: {
        spaceId: dto.spaceId,
        status: { in: [BookingStatus.PENDING, BookingStatus.CONFIRMED] },
        startTime: { lt: endTime },
        endTime: { gt: startTime },
      },
      select: { id: true },
    });
    if (conflict) {
      throw new ConflictException('The space is already booked for that time.');
    }

    return this.prisma.booking.create({
      data: { userId, spaceId: dto.spaceId, startTime, endTime },
    });
  }

  findAll() {
    return this.prisma.booking.findMany({
      include: {
        user: { select: { id: true, email: true } },
        space: true,
      },
      orderBy: { startTime: 'asc' },
    });
  }
}
