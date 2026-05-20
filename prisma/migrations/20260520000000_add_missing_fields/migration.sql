ALTER TYPE "CourseCategory" ADD VALUE IF NOT EXISTS 'CYBER';
ALTER TYPE "CourseCategory" ADD VALUE IF NOT EXISTS 'CLOUD';
ALTER TYPE "CourseCategory" ADD VALUE IF NOT EXISTS 'BLOCKCHAIN';
ALTER TYPE "CourseCategory" ADD VALUE IF NOT EXISTS 'DATA';
ALTER TYPE "CourseCategory" ADD VALUE IF NOT EXISTS 'DESIGN';
ALTER TYPE "CourseCategory" ADD VALUE IF NOT EXISTS 'BUSINESS';
ALTER TYPE "CourseCategory" ADD VALUE IF NOT EXISTS 'GAME';
ALTER TYPE "CourseCategory" ADD VALUE IF NOT EXISTS 'MUSIC';
ALTER TYPE "CourseCategory" ADD VALUE IF NOT EXISTS 'VIDEO';

ALTER TABLE "users" ADD COLUMN IF NOT EXISTS "referral_code" VARCHAR(20);

CREATE TABLE IF NOT EXISTS "referrals" (
    "id" BIGSERIAL NOT NULL,
    "referrer_id" BIGINT NOT NULL,
    "referred_id" BIGINT,
    "referred_email" VARCHAR(190) NOT NULL,
    "application_id" BIGINT,
    "xp_awarded" BOOLEAN NOT NULL DEFAULT false,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "referrals_pkey" PRIMARY KEY ("id")
);

CREATE INDEX IF NOT EXISTS "referrals_referrer_id_idx" ON "referrals"("referrer_id");
CREATE INDEX IF NOT EXISTS "referrals_referred_email_idx" ON "referrals"("referred_email");

DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'users_referral_code_key') THEN
    ALTER TABLE "users" ADD CONSTRAINT "users_referral_code_key" UNIQUE ("referral_code");
  END IF;
END $$;

DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'referrals_referrer_id_fkey') THEN
    ALTER TABLE "referrals" ADD CONSTRAINT "referrals_referrer_id_fkey" FOREIGN KEY ("referrer_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;
  END IF;
END $$;

DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'referrals_referred_id_fkey') THEN
    ALTER TABLE "referrals" ADD CONSTRAINT "referrals_referred_id_fkey" FOREIGN KEY ("referred_id") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;
  END IF;
END $$;

DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'referrals_application_id_fkey') THEN
    ALTER TABLE "referrals" ADD CONSTRAINT "referrals_application_id_fkey" FOREIGN KEY ("application_id") REFERENCES "applications"("id") ON DELETE SET NULL ON UPDATE CASCADE;
  END IF;
END $$;
