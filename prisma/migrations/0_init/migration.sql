-- Initial migration — full schema (generated to match prisma/schema.prisma; CI drift-checks it)
-- CreateEnum
CREATE TYPE "Role" AS ENUM ('member', 'leader', 'admin', 'superadmin');
CREATE TYPE "GivingStatus" AS ENUM ('pending', 'verified', 'rejected');

-- CreateTable
CREATE TABLE "User" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "phone" TEXT,
    "passwordHash" TEXT NOT NULL,
    "role" "Role" NOT NULL DEFAULT 'member',
    "cellId" TEXT,
    "department" TEXT,
    "avatar" TEXT,
    "emailVerified" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "lastLogin" TIMESTAMP(3),

    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Convert" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "phone" TEXT,
    "email" TEXT,
    "ageGroup" TEXT NOT NULL DEFAULT 'adult',
    "source" TEXT NOT NULL DEFAULT 'salvation-page',
    "note" TEXT,
    "status" TEXT NOT NULL DEFAULT 'new',
    "assignedTo" TEXT,
    "reporterId" TEXT,
    "firstContactAt" TIMESTAMP(3),
    "history" JSONB,
    "decisionDate" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Convert_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Visit" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "phone" TEXT NOT NULL,
    "email" TEXT,
    "date" TEXT NOT NULL,
    "visitors" INTEGER NOT NULL DEFAULT 1,
    "firstTime" TEXT,
    "children" BOOLEAN NOT NULL DEFAULT false,
    "note" TEXT,
    "status" TEXT NOT NULL DEFAULT 'new',
    "adminNote" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Visit_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Prayer" (
    "id" TEXT NOT NULL,
    "name" TEXT,
    "contact" TEXT,
    "category" TEXT NOT NULL DEFAULT 'Personal',
    "body" TEXT NOT NULL,
    "confidential" BOOLEAN NOT NULL DEFAULT true,
    "followUp" BOOLEAN NOT NULL DEFAULT false,
    "status" TEXT NOT NULL DEFAULT 'open',
    "assignedTo" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Prayer_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Testimony" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "category" TEXT NOT NULL,
    "body" TEXT NOT NULL,
    "consent" BOOLEAN NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'pending',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Testimony_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Volunteer" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "phone" TEXT NOT NULL,
    "email" TEXT,
    "memberStatus" TEXT NOT NULL DEFAULT 'Member',
    "department" TEXT NOT NULL,
    "skills" TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
    "availability" TEXT,
    "note" TEXT,
    "status" TEXT NOT NULL DEFAULT 'pending',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Volunteer_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "EventReg" (
    "id" TEXT NOT NULL,
    "eventSlug" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "phone" TEXT NOT NULL,
    "email" TEXT,
    "attendees" INTEGER NOT NULL DEFAULT 1,
    "member" TEXT NOT NULL DEFAULT 'visitor',
    "ticket" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "EventReg_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ContactMsg" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "phone" TEXT,
    "email" TEXT,
    "category" TEXT NOT NULL DEFAULT 'General enquiries',
    "message" TEXT NOT NULL,
    "method" TEXT DEFAULT 'Phone',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "ContactMsg_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "NewsletterSub" (
    "id" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "NewsletterSub_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "FoundationReg" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "phone" TEXT NOT NULL,
    "pref" TEXT NOT NULL DEFAULT 'Weekday Evening',
    "availability" TEXT,
    "status" TEXT NOT NULL DEFAULT 'pending',
    "cohort" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "FoundationReg_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "AttendanceReport" (
    "id" TEXT NOT NULL,
    "cellId" TEXT NOT NULL,
    "churchId" TEXT,
    "date" TEXT NOT NULL,
    "present" INTEGER NOT NULL,
    "visitors" INTEGER NOT NULL DEFAULT 0,
    "souls" INTEGER NOT NULL DEFAULT 0,
    "outreach" TEXT,
    "topic" TEXT,
    "note" TEXT,
    "leaderId" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "AttendanceReport_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "DeptAttendance" (
    "id" TEXT NOT NULL,
    "departmentId" TEXT NOT NULL,
    "date" TEXT NOT NULL,
    "present" INTEGER NOT NULL,
    "late" INTEGER NOT NULL DEFAULT 0,
    "absent" INTEGER NOT NULL DEFAULT 0,
    "activity" TEXT,
    "note" TEXT,
    "leaderId" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "DeptAttendance_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "FoundationProgress" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "moduleSlug" TEXT NOT NULL,
    "kind" TEXT NOT NULL DEFAULT 'module',
    "completed" BOOLEAN NOT NULL DEFAULT false,
    "score" INTEGER,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "FoundationProgress_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "GamificationProgress" (
    "id" TEXT NOT NULL,
    "key" TEXT NOT NULL,
    "progress" JSONB NOT NULL,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "GamificationProgress_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Preference" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "dailyWord" BOOLEAN NOT NULL DEFAULT false,
    "lastDelivered" TEXT,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Preference_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "GivingFund" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "description" TEXT,
    "purpose" TEXT,
    "active" BOOLEAN NOT NULL DEFAULT true,
    "sortOrder" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "GivingFund_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "BankAccount" (
    "id" TEXT NOT NULL,
    "fundId" TEXT NOT NULL,
    "bankName" TEXT NOT NULL,
    "accountName" TEXT NOT NULL,
    "accountNo" TEXT NOT NULL,
    "sortCode" TEXT,
    "currency" TEXT NOT NULL DEFAULT 'NGN',
    "instructions" TEXT,
    "active" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "BankAccount_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "GivingTransaction" (
    "id" TEXT NOT NULL,
    "userId" TEXT,
    "fundId" TEXT NOT NULL,
    "bankAccountId" TEXT,
    "amount" DECIMAL(12,2) NOT NULL,
    "currency" TEXT NOT NULL DEFAULT 'NGN',
    "reference" TEXT,
    "popUrl" TEXT,
    "popMime" TEXT,
    "note" TEXT,
    "status" "GivingStatus" NOT NULL DEFAULT 'pending',
    "verifiedBy" TEXT,
    "verifiedAt" TIMESTAMP(3),
    "receiptNo" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "GivingTransaction_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "AuditLog" (
    "id" TEXT NOT NULL,
    "userId" TEXT,
    "action" TEXT NOT NULL,
    "entity" TEXT,
    "entityId" TEXT,
    "meta" JSONB,
    "ip" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "AuditLog_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Notification" (
    "id" TEXT NOT NULL,
    "userId" TEXT,
    "title" TEXT NOT NULL,
    "body" TEXT NOT NULL,
    "href" TEXT,
    "read" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Notification_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "User_email_key" ON "User"("email");

-- CreateIndex
CREATE INDEX "Convert_status_idx" ON "Convert"("status");

-- CreateIndex
CREATE INDEX "Convert_createdAt_idx" ON "Convert"("createdAt");

-- CreateIndex
CREATE UNIQUE INDEX "EventReg_ticket_key" ON "EventReg"("ticket");

-- CreateIndex
CREATE UNIQUE INDEX "NewsletterSub_email_key" ON "NewsletterSub"("email");

-- CreateIndex
CREATE INDEX "AttendanceReport_cellId_idx" ON "AttendanceReport"("cellId");

-- CreateIndex
CREATE INDEX "AttendanceReport_churchId_idx" ON "AttendanceReport"("churchId");

-- CreateIndex
CREATE INDEX "AttendanceReport_date_idx" ON "AttendanceReport"("date");

-- CreateIndex
CREATE INDEX "DeptAttendance_departmentId_idx" ON "DeptAttendance"("departmentId");

-- CreateIndex
CREATE INDEX "DeptAttendance_date_idx" ON "DeptAttendance"("date");

-- CreateIndex
CREATE UNIQUE INDEX "FoundationProgress_userId_moduleSlug_kind_key" ON "FoundationProgress"("userId", "moduleSlug", "kind");

-- CreateIndex
CREATE UNIQUE INDEX "GamificationProgress_key_key" ON "GamificationProgress"("key");

-- CreateIndex
CREATE UNIQUE INDEX "Preference_userId_key" ON "Preference"("userId");

-- CreateIndex
CREATE UNIQUE INDEX "GivingFund_name_key" ON "GivingFund"("name");

-- CreateIndex
CREATE UNIQUE INDEX "GivingFund_slug_key" ON "GivingFund"("slug");

-- CreateIndex
CREATE INDEX "GivingTransaction_fundId_idx" ON "GivingTransaction"("fundId");

-- CreateIndex
CREATE INDEX "GivingTransaction_userId_idx" ON "GivingTransaction"("userId");

-- CreateIndex
CREATE INDEX "GivingTransaction_status_idx" ON "GivingTransaction"("status");

-- CreateIndex
CREATE UNIQUE INDEX "GivingTransaction_receiptNo_key" ON "GivingTransaction"("receiptNo");

-- CreateIndex
CREATE INDEX "AuditLog_action_idx" ON "AuditLog"("action");

-- CreateIndex
CREATE INDEX "Notification_userId_idx" ON "Notification"("userId");

-- AddForeignKey
ALTER TABLE "FoundationProgress" ADD CONSTRAINT "FoundationProgress_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "BankAccount" ADD CONSTRAINT "BankAccount_fundId_fkey" FOREIGN KEY ("fundId") REFERENCES "GivingFund"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "GivingTransaction" ADD CONSTRAINT "GivingTransaction_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "GivingTransaction" ADD CONSTRAINT "GivingTransaction_fundId_fkey" FOREIGN KEY ("fundId") REFERENCES "GivingFund"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "AuditLog" ADD CONSTRAINT "AuditLog_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;
