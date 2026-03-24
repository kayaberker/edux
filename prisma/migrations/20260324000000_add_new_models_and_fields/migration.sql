-- AlterTable: User - add new fields
ALTER TABLE "users" ADD COLUMN "avatar_url" VARCHAR(500),
                    ADD COLUMN "phone" VARCHAR(30),
                    ADD COLUMN "is_email_verified" BOOLEAN NOT NULL DEFAULT false,
                    ADD COLUMN "last_login_at" TIMESTAMP(3);

-- AlterTable: Course - add new fields (slug with temp default, then drop default)
ALTER TABLE "courses" ADD COLUMN "slug" VARCHAR(200),
                      ADD COLUMN "thumbnail_url" VARCHAR(500),
                      ADD COLUMN "level" VARCHAR(40),
                      ADD COLUMN "is_published" BOOLEAN NOT NULL DEFAULT false,
                      ADD COLUMN "max_students" INTEGER,
                      ADD COLUMN "duration" INTEGER;

-- Populate slug for existing rows using id-based value
UPDATE "courses" SET "slug" = CONCAT('course-', id::text) WHERE "slug" IS NULL;

-- Now make slug NOT NULL
ALTER TABLE "courses" ALTER COLUMN "slug" SET NOT NULL;

-- CreateIndex for slug unique
CREATE UNIQUE INDEX "courses_slug_key" ON "courses"("slug");

-- AlterTable: CourseEnrollment - add new fields
ALTER TABLE "course_enrollments" ADD COLUMN "completion_percent" INTEGER NOT NULL DEFAULT 0,
                                 ADD COLUMN "completed_at" TIMESTAMP(3);

-- CreateTable: settings
CREATE TABLE "settings" (
    "id" BIGSERIAL NOT NULL,
    "group" VARCHAR(64) NOT NULL,
    "key" VARCHAR(128) NOT NULL,
    "value" TEXT,
    "is_secret" BOOLEAN NOT NULL DEFAULT false,
    "updated_at" TIMESTAMP(3) NOT NULL,
    "updated_by" BIGINT,

    CONSTRAINT "settings_pkey" PRIMARY KEY ("id")
);

-- CreateTable: certificates
CREATE TABLE "certificates" (
    "id" BIGSERIAL NOT NULL,
    "user_id" BIGINT NOT NULL,
    "course_id" BIGINT NOT NULL,
    "enrollment_id" BIGINT,
    "verification_code" VARCHAR(32) NOT NULL,
    "issued_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "certificates_pkey" PRIMARY KEY ("id")
);

-- CreateTable: notifications
CREATE TABLE "notifications" (
    "id" BIGSERIAL NOT NULL,
    "user_id" BIGINT NOT NULL,
    "type" VARCHAR(64) NOT NULL,
    "title" VARCHAR(255) NOT NULL,
    "message" TEXT,
    "link" VARCHAR(500),
    "is_read" BOOLEAN NOT NULL DEFAULT false,
    "read_at" TIMESTAMP(3),
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "notifications_pkey" PRIMARY KEY ("id")
);

-- CreateTable: password_reset_tokens
CREATE TABLE "password_reset_tokens" (
    "id" BIGSERIAL NOT NULL,
    "user_id" BIGINT NOT NULL,
    "token_hash" VARCHAR(255) NOT NULL,
    "expires_at" TIMESTAMP(3) NOT NULL,
    "used_at" TIMESTAMP(3),
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "password_reset_tokens_pkey" PRIMARY KEY ("id")
);

-- CreateTable: announcements
CREATE TABLE "announcements" (
    "id" BIGSERIAL NOT NULL,
    "title" VARCHAR(255) NOT NULL,
    "body" TEXT NOT NULL,
    "target_role" VARCHAR(32) NOT NULL DEFAULT 'ALL',
    "course_id" BIGINT,
    "sent_at" TIMESTAMP(3),
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "announcements_pkey" PRIMARY KEY ("id")
);

-- CreateIndex: settings unique [group, key]
CREATE UNIQUE INDEX "settings_group_key_key" ON "settings"("group", "key");

-- CreateIndex: settings index [group]
CREATE INDEX "settings_group_idx" ON "settings"("group");

-- CreateIndex: certificates unique [verification_code]
CREATE UNIQUE INDEX "certificates_verification_code_key" ON "certificates"("verification_code");

-- CreateIndex: certificates unique [user_id, course_id]
CREATE UNIQUE INDEX "certificates_user_id_course_id_key" ON "certificates"("user_id", "course_id");

-- CreateIndex: notifications index [user_id, is_read]
CREATE INDEX "notifications_user_id_is_read_idx" ON "notifications"("user_id", "is_read");

-- CreateIndex: password_reset_tokens index [token_hash]
CREATE INDEX "password_reset_tokens_token_hash_idx" ON "password_reset_tokens"("token_hash");

-- AddForeignKey: settings.updated_by -> users.id
ALTER TABLE "settings" ADD CONSTRAINT "settings_updated_by_fkey"
    FOREIGN KEY ("updated_by") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey: certificates.user_id -> users.id
ALTER TABLE "certificates" ADD CONSTRAINT "certificates_user_id_fkey"
    FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey: certificates.course_id -> courses.id
ALTER TABLE "certificates" ADD CONSTRAINT "certificates_course_id_fkey"
    FOREIGN KEY ("course_id") REFERENCES "courses"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey: notifications.user_id -> users.id
ALTER TABLE "notifications" ADD CONSTRAINT "notifications_user_id_fkey"
    FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey: password_reset_tokens.user_id -> users.id
ALTER TABLE "password_reset_tokens" ADD CONSTRAINT "password_reset_tokens_user_id_fkey"
    FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey: announcements.course_id -> courses.id
ALTER TABLE "announcements" ADD CONSTRAINT "announcements_course_id_fkey"
    FOREIGN KEY ("course_id") REFERENCES "courses"("id") ON DELETE SET NULL ON UPDATE CASCADE;
