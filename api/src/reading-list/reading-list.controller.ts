import { Body, Controller, Post, Req, UseGuards } from '@nestjs/common';
import type { Request } from 'express';
import { JwtAuthGuard } from '../auth/jwt-auth.guard.js';
import { MergeReadingListDto } from './dto/merge-reading-list.dto.js';
import { ReadingListService } from './reading-list.service.js';

interface AuthenticatedRequest extends Request {
  user: { userId: number };
}

@Controller('reading-list')
@UseGuards(JwtAuthGuard)
export class ReadingListController {
  constructor(private readingListService: ReadingListService) {}

  @Post('merge')
  merge(@Req() request: AuthenticatedRequest, @Body() dto: MergeReadingListDto) {
    return this.readingListService.merge(request.user.userId, dto.bookIds);
  }
}
