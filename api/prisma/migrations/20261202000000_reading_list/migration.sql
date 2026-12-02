CREATE TABLE "ReadingListItem" (
    "userId" INTEGER NOT NULL,
    "bookId" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "ReadingListItem_pkey" PRIMARY KEY ("userId", "bookId")
);

CREATE INDEX "ReadingListItem_bookId_idx" ON "ReadingListItem"("bookId");

ALTER TABLE "ReadingListItem"
ADD CONSTRAINT "ReadingListItem_userId_fkey"
FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE "ReadingListItem"
ADD CONSTRAINT "ReadingListItem_bookId_fkey"
FOREIGN KEY ("bookId") REFERENCES "Book"("id") ON DELETE CASCADE ON UPDATE CASCADE;
