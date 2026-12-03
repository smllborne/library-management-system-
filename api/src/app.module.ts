import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { GenresModule } from './genres/genres.module.js';
import { PrismaModule } from './prisma/prisma.module.js';
import { BooksModule } from './books/books.module.js';
import { AuthModule } from './auth/auth.module.js';
import { ReadingListModule } from './reading-list/reading-list.module.js';
import { BorrowRequestsModule } from './borrow-requests/borrow-requests.module.js';
import { BookingsModule } from './bookings/bookings.module.js';
import { SpacesModule } from './spaces/spaces.module.js';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    GenresModule,
    PrismaModule,
    BooksModule,
    AuthModule,
    ReadingListModule,
    BorrowRequestsModule,
    BookingsModule,
    SpacesModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
