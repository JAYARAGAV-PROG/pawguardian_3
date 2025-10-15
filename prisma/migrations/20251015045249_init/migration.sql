-- AlterTable
ALTER TABLE "RecipientRequest" ADD COLUMN "notes" TEXT;
ALTER TABLE "RecipientRequest" ADD COLUMN "urgency" INTEGER;

-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_DonorListing" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "petId" TEXT NOT NULL,
    "organs" TEXT,
    "status" TEXT NOT NULL DEFAULT 'PENDING',
    "diseaseScreened" BOOLEAN NOT NULL DEFAULT false,
    "vetCleared" BOOLEAN NOT NULL DEFAULT false,
    "notes" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "DonorListing_petId_fkey" FOREIGN KEY ("petId") REFERENCES "Pet" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);
INSERT INTO "new_DonorListing" ("createdAt", "id", "organs", "petId", "status") SELECT "createdAt", "id", "organs", "petId", "status" FROM "DonorListing";
DROP TABLE "DonorListing";
ALTER TABLE "new_DonorListing" RENAME TO "DonorListing";
CREATE INDEX "DonorListing_status_idx" ON "DonorListing"("status");
CREATE INDEX "DonorListing_createdAt_idx" ON "DonorListing"("createdAt");
CREATE TABLE "new_Pet" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "ownerId" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "species" TEXT NOT NULL,
    "breed" TEXT,
    "ageYears" INTEGER,
    "bloodType" TEXT,
    "city" TEXT,
    "state" TEXT,
    "country" TEXT,
    "lat" REAL,
    "lng" REAL,
    "healthStatus" TEXT NOT NULL DEFAULT 'UNKNOWN',
    "deceased" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "Pet_ownerId_fkey" FOREIGN KEY ("ownerId") REFERENCES "User" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);
INSERT INTO "new_Pet" ("ageYears", "breed", "createdAt", "id", "name", "ownerId", "species") SELECT "ageYears", "breed", "createdAt", "id", "name", "ownerId", "species" FROM "Pet";
DROP TABLE "Pet";
ALTER TABLE "new_Pet" RENAME TO "Pet";
CREATE INDEX "Pet_ownerId_idx" ON "Pet"("ownerId");
CREATE INDEX "Pet_species_idx" ON "Pet"("species");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;

-- CreateIndex
CREATE INDEX "RecipientRequest_status_idx" ON "RecipientRequest"("status");

-- CreateIndex
CREATE INDEX "RecipientRequest_createdAt_idx" ON "RecipientRequest"("createdAt");
