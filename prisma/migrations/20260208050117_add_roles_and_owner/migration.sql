-- CreateEnum
CREATE TYPE "Role" AS ENUM ('USER', 'SHOP_OWNER', 'ADMIN');

-- AlterTable
ALTER TABLE "PetShop" ADD COLUMN     "userId" TEXT;

-- AlterTable
ALTER TABLE "User" ADD COLUMN     "role" "Role" NOT NULL DEFAULT 'USER';

-- AddForeignKey
ALTER TABLE "PetShop" ADD CONSTRAINT "PetShop_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;
