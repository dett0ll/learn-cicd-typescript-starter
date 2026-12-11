import { expect, test } from "vitest";
import { getAPIKey } from "../api/auth.js";

test("describe what should happen", () => {
  const result = getAPIKey({ authorization: "ApiKey banana" });
  expect(result).toBe("banana");
});
