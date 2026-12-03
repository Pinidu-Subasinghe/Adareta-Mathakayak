import "dotenv/config";
import crypto from "crypto";
import { eq } from "drizzle-orm";
import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import { hashPassword } from "better-auth/crypto";
import * as schema from "./schema";

async function seedAdmin() {
  const databaseUrl = process.env.DATABASE_URL;
  const name = process.env.ADMIN_SEED_NAME?.trim() || "Concert Admin";
  const email = process.env.ADMIN_SEED_EMAIL?.trim().toLowerCase();
  const password = process.env.ADMIN_SEED_PASSWORD;

  if (!databaseUrl || databaseUrl.includes("<user>")) {
    console.error("ERROR: Set a real Neon DATABASE_URL in .env first.");
    process.exit(1);
  }

  if (!email || !password) {
    console.error(
      "ERROR: Set ADMIN_SEED_EMAIL and ADMIN_SEED_PASSWORD in .env."
    );
    process.exit(1);
  }

  if (password.length < 12) {
    console.error(
      "ERROR: ADMIN_SEED_PASSWORD must be at least 12 characters long."
    );
    process.exit(1);
  }

  const sql = neon(databaseUrl);
  const db = drizzle(sql, { schema });

  const existing = await db
    .select()
    .from(schema.user)
    .where(eq(schema.user.email, email))
    .limit(1);

  if (existing.length > 0 && existing[0]) {
    await db
      .update(schema.user)
      .set({ role: "admin", emailVerified: true, updatedAt: new Date() })
      .where(eq(schema.user.id, existing[0].id));
    console.log(`Updated existing user (${email}) to role="admin".`);
  } else {
    const userId = crypto.randomUUID();
    const accountId = crypto.randomUUID();
    const passwordHash = await hashPassword(password);
    const now = new Date();

    await db.insert(schema.user).values({
      id: userId,
      name,
      email,
      emailVerified: true,
      role: "admin",
      createdAt: now,
      updatedAt: now,
    });

    await db.insert(schema.account).values({
      id: accountId,
      accountId: userId,
      providerId: "credential",
      userId,
      password: passwordHash,
      createdAt: now,
      updatedAt: now,
    });

    console.log(`Created secure admin account: ${email}`);
  }

  await db
    .insert(schema.siteSettings)
    .values({
      id: "default",
      concertTitle: "Adareta Mathakayak",
      tagline: "Live in Concert — An Unforgettable Musical Evening",
      heroDescription:
        "Join us for a soulful celebration of timeless melodies, live orchestration, and unforgettable performances crafted to stay in your heart forever.",
    })
    .onConflictDoNothing();

  console.log("Verified default site_settings row.");
  console.log(
    "Done! Remember to rotate ADMIN_SEED_PASSWORD or remove it from production .env."
  );
}

seedAdmin().catch((err) => {
  console.error("Failed to seed admin account:", err);
  process.exit(1);
});
