-- CreateTable
CREATE TABLE "Match" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "donorId" TEXT NOT NULL,
    "recipientId" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'REQUESTED',
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "Match_donorId_fkey" FOREIGN KEY ("donorId") REFERENCES "DonorListing" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "Match_recipientId_fkey" FOREIGN KEY ("recipientId") REFERENCES "RecipientRequest" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);
