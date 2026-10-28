-- AlterTable
ALTER TABLE "Task" ADD COLUMN     "completed" BOOLEAN NOT NULL DEFAULT false;

-- AlterTable
ALTER TABLE "TodoList" ADD COLUMN     "themeColor" TEXT NOT NULL DEFAULT 'blue';
