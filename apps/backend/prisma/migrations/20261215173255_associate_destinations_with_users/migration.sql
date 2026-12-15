-- AlterTable
ALTER TABLE "Destination" ADD COLUMN     "userId" INTEGER;

-- CreateIndex
CREATE INDEX "Destination_userId_idx" ON "Destination"("userId");

-- AddForeignKey
ALTER TABLE "Destination" ADD CONSTRAINT "Destination_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;
