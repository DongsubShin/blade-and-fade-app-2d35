"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.InitialSchema1715000000000 = void 0;
class InitialSchema1715000000000 {
    constructor() {
        this.name = 'InitialSchema1715000000000';
    }
    async up(queryRunner) {
        await queryRunner.query(`CREATE TYPE "users_role_enum" AS ENUM('admin', 'barber', 'client')`);
        await queryRunner.query(`CREATE TYPE "bookings_status_enum" AS ENUM('pending', 'confirmed', 'completed', 'cancelled', 'no_show')`);
        await queryRunner.query(`CREATE TYPE "queue_entries_status_enum" AS ENUM('waiting', 'serving', 'completed', 'cancelled')`);
        await queryRunner.query(`CREATE TYPE "notifications_type_enum" AS ENUM('sms', 'email', 'push')`);
        await queryRunner.query(`CREATE TYPE "notifications_status_enum" AS ENUM('scheduled', 'sent', 'failed')`);
        await queryRunner.query(`CREATE TYPE "payments_status_enum" AS ENUM('pending', 'succeeded', 'failed', 'refunded')`);
        await queryRunner.query(`CREATE TABLE "users" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_at" TIMESTAMP NOT NULL DEFAULT now(), "updated_at" TIMESTAMP NOT NULL DEFAULT now(), "deleted_at" TIMESTAMP, "email" character varying NOT NULL, "password_hash" character varying NOT NULL, "full_name" character varying NOT NULL, "role" "users_role_enum" NOT NULL DEFAULT 'client', CONSTRAINT "UQ_97672db88f1d4d1e0a191773d44" UNIQUE ("email"), CONSTRAINT "PK_a3ffb1c0c8416b9fc6f907b7433" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE INDEX "idx_user_email" ON "users" ("email") `);
        await queryRunner.query(`CREATE TABLE "barbers" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_at" TIMESTAMP NOT NULL DEFAULT now(), "updated_at" TIMESTAMP NOT NULL DEFAULT now(), "deleted_at" TIMESTAMP, "user_id" uuid NOT NULL, "specialties" text array NOT NULL DEFAULT '{}', "working_hours" jsonb, "is_active" boolean NOT NULL DEFAULT true, CONSTRAINT "REL_0989335c051771c7b1ee3f7312" UNIQUE ("user_id"), CONSTRAINT "PK_40608775f05353c791676409375" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE INDEX "idx_barber_user_id" ON "barbers" ("user_id") `);
        await queryRunner.query(`CREATE TABLE "clients" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_at" TIMESTAMP NOT NULL DEFAULT now(), "updated_at" TIMESTAMP NOT NULL DEFAULT now(), "deleted_at" TIMESTAMP, "user_id" uuid, "phone" character varying NOT NULL, "visit_count" integer NOT NULL DEFAULT 0, "notes" text, CONSTRAINT "UQ_client_phone" UNIQUE ("phone"), CONSTRAINT "REL_client_user" UNIQUE ("user_id"), CONSTRAINT "PK_clients" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE INDEX "idx_client_user_id" ON "clients" ("user_id") `);
        await queryRunner.query(`CREATE INDEX "idx_client_phone" ON "clients" ("phone") `);
        await queryRunner.query(`CREATE TABLE "services" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_at" TIMESTAMP NOT NULL DEFAULT now(), "updated_at" TIMESTAMP NOT NULL DEFAULT now(), "deleted_at" TIMESTAMP, "name" character varying NOT NULL, "description" text, "duration_minutes" integer NOT NULL, "price" decimal(10,2) NOT NULL, "category" character varying NOT NULL, CONSTRAINT "PK_services" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "bookings" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_at" TIMESTAMP NOT NULL DEFAULT now(), "updated_at" TIMESTAMP NOT NULL DEFAULT now(), "deleted_at" TIMESTAMP, "barber_id" uuid NOT NULL, "client_id" uuid NOT NULL, "scheduled_at" TIMESTAMP NOT NULL, "status" "bookings_status_enum" NOT NULL DEFAULT 'pending', CONSTRAINT "PK_bookings" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE INDEX "idx_booking_barber_id" ON "bookings" ("barber_id") `);
        await queryRunner.query(`CREATE INDEX "idx_booking_client_id" ON "bookings" ("client_id") `);
        await queryRunner.query(`CREATE INDEX "idx_booking_scheduled_at" ON "bookings" ("scheduled_at") `);
        await queryRunner.query(`CREATE TABLE "booking_services" ("booking_id" uuid NOT NULL, "service_id" uuid NOT NULL, CONSTRAINT "PK_booking_services" PRIMARY KEY ("booking_id", "service_id"))`);
        await queryRunner.query(`CREATE TABLE "queue_entries" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_at" TIMESTAMP NOT NULL DEFAULT now(), "updated_at" TIMESTAMP NOT NULL DEFAULT now(), "deleted_at" TIMESTAMP, "client_id" uuid NOT NULL, "barber_id" uuid, "position" integer NOT NULL, "status" "queue_entries_status_enum" NOT NULL DEFAULT 'waiting', "estimated_wait_minutes" integer NOT NULL, CONSTRAINT "PK_queue_entries" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE INDEX "idx_queue_status" ON "queue_entries" ("status") `);
        await queryRunner.query(`CREATE TABLE "loyalty_cards" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_at" TIMESTAMP NOT NULL DEFAULT now(), "updated_at" TIMESTAMP NOT NULL DEFAULT now(), "deleted_at" TIMESTAMP, "client_id" uuid NOT NULL, "points" integer NOT NULL DEFAULT 0, "tier" character varying NOT NULL DEFAULT 'Bronze', "rewards_available" jsonb NOT NULL DEFAULT '[]', CONSTRAINT "REL_loyalty_client" UNIQUE ("client_id"), CONSTRAINT "PK_loyalty_cards" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "notifications" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_at" TIMESTAMP NOT NULL DEFAULT now(), "updated_at" TIMESTAMP NOT NULL DEFAULT now(), "deleted_at" TIMESTAMP, "client_id" uuid NOT NULL, "type" "notifications_type_enum" NOT NULL, "message" text NOT NULL, "scheduled_at" TIMESTAMP NOT NULL, "sent_at" TIMESTAMP, "status" "notifications_status_enum" NOT NULL DEFAULT 'scheduled', CONSTRAINT "PK_notifications" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE INDEX "idx_notification_scheduled" ON "notifications" ("scheduled_at") `);
        await queryRunner.query(`CREATE TABLE "commissions" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_at" TIMESTAMP NOT NULL DEFAULT now(), "updated_at" TIMESTAMP NOT NULL DEFAULT now(), "deleted_at" TIMESTAMP, "barber_id" uuid NOT NULL, "booking_id" uuid NOT NULL, "amount" decimal(10,2) NOT NULL, "rate" decimal(5,2) NOT NULL, "paid_at" TIMESTAMP, CONSTRAINT "REL_commission_booking" UNIQUE ("booking_id"), CONSTRAINT "PK_commissions" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "payments" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_at" TIMESTAMP NOT NULL DEFAULT now(), "updated_at" TIMESTAMP NOT NULL DEFAULT now(), "deleted_at" TIMESTAMP, "booking_id" uuid NOT NULL, "amount" decimal(10,2) NOT NULL, "stripe_id" character varying, "status" "payments_status_enum" NOT NULL DEFAULT 'pending', CONSTRAINT "REL_payment_booking" UNIQUE ("booking_id"), CONSTRAINT "PK_payments" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE INDEX "idx_payment_stripe_id" ON "payments" ("stripe_id") `);
        await queryRunner.query(`ALTER TABLE "barbers" ADD CONSTRAINT "FK_barber_user" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE`);
        await queryRunner.query(`ALTER TABLE "clients" ADD CONSTRAINT "FK_client_user" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE SET NULL`);
        await queryRunner.query(`ALTER TABLE "bookings" ADD CONSTRAINT "FK_booking_barber" FOREIGN KEY ("barber_id") REFERENCES "barbers"("id")`);
        await queryRunner.query(`ALTER TABLE "bookings" ADD CONSTRAINT "FK_booking_client" FOREIGN KEY ("client_id") REFERENCES "clients"("id")`);
        await queryRunner.query(`ALTER TABLE "booking_services" ADD CONSTRAINT "FK_bs_booking" FOREIGN KEY ("booking_id") REFERENCES "bookings"("id") ON DELETE CASCADE`);
        await queryRunner.query(`ALTER TABLE "booking_services" ADD CONSTRAINT "FK_bs_service" FOREIGN KEY ("service_id") REFERENCES "services"("id") ON DELETE CASCADE`);
        await queryRunner.query(`ALTER TABLE "queue_entries" ADD CONSTRAINT "FK_queue_client" FOREIGN KEY ("client_id") REFERENCES "clients"("id")`);
        await queryRunner.query(`ALTER TABLE "queue_entries" ADD CONSTRAINT "FK_queue_barber" FOREIGN KEY ("barber_id") REFERENCES "barbers"("id")`);
        await queryRunner.query(`ALTER TABLE "loyalty_cards" ADD CONSTRAINT "FK_loyalty_client" FOREIGN KEY ("client_id") REFERENCES "clients"("id")`);
        await queryRunner.query(`ALTER TABLE "notifications" ADD CONSTRAINT "FK_notification_client" FOREIGN KEY ("client_id") REFERENCES "clients"("id")`);
        await queryRunner.query(`ALTER TABLE "commissions" ADD CONSTRAINT "FK_commission_barber" FOREIGN KEY ("barber_id") REFERENCES "barbers"("id")`);
        await queryRunner.query(`ALTER TABLE "commissions" ADD CONSTRAINT "FK_commission_booking" FOREIGN KEY ("booking_id") REFERENCES "bookings"("id")`);
        await queryRunner.query(`ALTER TABLE "payments" ADD CONSTRAINT "FK_payment_booking" FOREIGN KEY ("booking_id") REFERENCES "bookings"("id")`);
    }
    async down(queryRunner) {
        await queryRunner.query(`DROP TABLE "payments"`);
        await queryRunner.query(`DROP TABLE "commissions"`);
        await queryRunner.query(`DROP TABLE "notifications"`);
        await queryRunner.query(`DROP TABLE "loyalty_cards"`);
        await queryRunner.query(`DROP TABLE "queue_entries"`);
        await queryRunner.query(`DROP TABLE "booking_services"`);
        await queryRunner.query(`DROP TABLE "bookings"`);
        await queryRunner.query(`DROP TABLE "services"`);
        await queryRunner.query(`DROP TABLE "clients"`);
        await queryRunner.query(`DROP TABLE "barbers"`);
        await queryRunner.query(`DROP TABLE "users"`);
        await queryRunner.query(`DROP TYPE "payments_status_enum"`);
        await queryRunner.query(`DROP TYPE "notifications_status_enum"`);
        await queryRunner.query(`DROP TYPE "notifications_type_enum"`);
        await queryRunner.query(`DROP TYPE "queue_entries_status_enum"`);
        await queryRunner.query(`DROP TYPE "bookings_status_enum"`);
        await queryRunner.query(`DROP TYPE "users_role_enum"`);
    }
}
exports.InitialSchema1715000000000 = InitialSchema1715000000000;
//# sourceMappingURL=1715000000000-InitialSchema.js.map