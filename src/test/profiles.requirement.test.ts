// @vitest-environment node
import { beforeAll, describe, expect, it } from "vitest";
import type { PGlite } from "@electric-sql/pglite";
import { asUser, createUser, testDb } from "./db";

let db: PGlite;
beforeAll(async () => {
  db = await testDb();
});

describe("Each account has its own display-name profile", () => {
  it("Creating an account automatically creates a profile with the supplied display name", async () => {
    const userId = await createUser(db, "aya@test.dev", "Aya Noor");

    const { rows } = await db.query<{ id: string; display_name: string }>(
      "select id, display_name from public.profiles where id = $1",
      [userId],
    );

    expect(rows).toEqual([{ id: userId, display_name: "Aya Noor" }]);
  });

  it("A signed-in user cannot read another user's profile", async () => {
    const ownerId = await createUser(db, "owner@test.dev", "Owner User");
    const visitorId = await createUser(db, "visitor@test.dev", "Visitor User");

    const { rows } = await asUser(db, visitorId, (tx) =>
      tx.query("select id from public.profiles where id = $1", [ownerId]),
    );

    expect(rows).toEqual([]);
  });
});
