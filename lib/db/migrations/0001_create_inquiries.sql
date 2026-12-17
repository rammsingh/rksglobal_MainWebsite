CREATE TABLE IF NOT EXISTS "inquiries" (
  "id" BIGSERIAL PRIMARY KEY,
  "name" VARCHAR(120) NOT NULL,
  "company" VARCHAR(160),
  "email" VARCHAR(254) NOT NULL,
  "mobile" VARCHAR(40),
  "country" VARCHAR(100),
  "service" VARCHAR(120),
  "budget" VARCHAR(120),
  "message" TEXT NOT NULL,
  "source" VARCHAR(32) NOT NULL DEFAULT 'website',
  "status" VARCHAR(32) NOT NULL DEFAULT 'new',
  "created_at" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  "updated_at" TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS "inquiries_email_idx" ON "inquiries" ("email");
CREATE INDEX IF NOT EXISTS "inquiries_created_at_idx" ON "inquiries" ("created_at");

CREATE OR REPLACE FUNCTION set_inquiries_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trg_inquiries_updated_at ON "inquiries";
CREATE TRIGGER trg_inquiries_updated_at
  BEFORE UPDATE ON "inquiries"
  FOR EACH ROW
  EXECUTE FUNCTION set_inquiries_updated_at();
