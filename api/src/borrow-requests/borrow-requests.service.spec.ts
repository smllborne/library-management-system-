import { Test, TestingModule } from '@nestjs/testing';
import { BorrowRequestsService } from './borrow-requests.service.js';
import { PrismaService } from '../prisma/prisma.service.js';

describe('BorrowRequestsService', () => {
  let service: BorrowRequestsService;
  const prisma = {
    readingListItem: { findUnique: vi.fn() },
    borrowRequest: {
      create: vi.fn(),
      findMany: vi.fn(),
      findUnique: vi.fn(),
      update: vi.fn(),
    },
  };

  beforeEach(async () => {
    vi.clearAllMocks();
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        BorrowRequestsService,
        { provide: PrismaService, useValue: prisma },
      ],
    }).compile();

    service = module.get<BorrowRequestsService>(BorrowRequestsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('creates a request using a book from the user reading list', async () => {
    const book = { id: 8, title: 'The Book', author: 'A. Writer' };
    prisma.readingListItem.findUnique.mockResolvedValue({ book });
    prisma.borrowRequest.create.mockResolvedValue({ id: 3 });

    await expect(service.create(5, book.id)).resolves.toEqual({ id: 3 });
    expect(prisma.borrowRequest.create).toHaveBeenCalledWith({
      data: {
        userId: 5,
        bookId: book.id,
        bookTitle: book.title,
        bookAuthor: book.author,
      },
    });
  });
});
