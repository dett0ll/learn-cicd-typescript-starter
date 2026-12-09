import { describe, expect, test } from "vitest";
import { getAPIKey } from "../api/auth.ts";

test("describe what should happen", () => {
  const result = getAPIKey({ authorization: "ApiKey banana" });
  expect(result).toBe("banana");
});
