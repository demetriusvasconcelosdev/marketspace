import test from "node:test";
import assert from "node:assert/strict";
import { canPublish } from "../src/domain/listings.ts";
test("listings rules", () =>
  assert.equal(canPublish("a", "http://example.org", 50), false));
