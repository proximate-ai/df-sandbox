import { expect, test } from "bun:test";
import { sum } from "./sum";

test("sum adds two amounts", () => {
  expect(sum(2, 3)).toBe(5);
});
