import { BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { ReadingListService } from './reading-list.service.js';

describe('ReadingListService', () => {
  const prisma = {
    book: { findMany: vi.fn() },
    readingListItem: {
      createMany: vi.fn(),
      findMany: vi.fn(),
    },
  };
  const service = new ReadingListService(prisma as unknown as PrismaService);

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('merges guest books with existing account items without duplicates', async () => {
    const accountItems = [{ book: { id: 1 } }, { book: { id: 2 } }];
    prisma.book.findMany.mockResolvedValue([{ id: 1 }, { id: 2 }]);
    prisma.readingListItem.createMany.mockResolvedValue({ count: 1 });
    prisma.readingListItem.findMany.mockResolvedValue(accountItems);

    await expect(service.merge(42, [1, 2])).resolves.toEqual([{ id: 1 }, { id: 2 }]);
    expect(prisma.readingListItem.createMany).toHaveBeenCalledWith({
      data: [{ userId: 42, bookId: 1 }, { userId: 42, bookId: 2 }],
      skipDuplicates: true,
    });
  });

  it('rejects book IDs that are not in the catalog', async () => {
    prisma.book.findMany.mockResolvedValue([]);

    await expect(service.merge(42, [999])).rejects.toBeInstanceOf(BadRequestException);
    expect(prisma.readingListItem.createMany).not.toHaveBeenCalled();
  });
});
