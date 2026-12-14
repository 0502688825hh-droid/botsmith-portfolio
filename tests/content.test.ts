import { describe, expect, it } from "vitest";
import { ru } from "@/content/ru";
import { en } from "@/content/en";
import { getDict } from "@/content";

function deepKeys(value: unknown, prefix = ""): string[] {
  if (Array.isArray(value)) {
    return value.flatMap((item, i) => deepKeys(item, `${prefix}[${i}]`));
  }
  if (value && typeof value === "object") {
    return Object.entries(value).flatMap(([k, v]) => [
      `${prefix}.${k}`,
      ...deepKeys(v, `${prefix}.${k}`),
    ]);
  }
  return [];
}

function strings(value: unknown): string[] {
  if (typeof value === "string") return [value];
  if (Array.isArray(value)) return value.flatMap(strings);
  if (value && typeof value === "object") return Object.values(value).flatMap(strings);
  return [];
}

describe("content", () => {
  it("content keys match", () => {
    expect(deepKeys(ru)).toEqual(deepKeys(en));
  });

  it("no empty strings", () => {
    for (const s of [...strings(ru), ...strings(en)]) {
      expect(s.trim().length).toBeGreaterThan(0);
    }
  });

  it("getDict returns the right language", () => {
    expect(getDict("ru")).toBe(ru);
    expect(getDict("en")).toBe(en);
  });

  it("case ids and published flags are identical across languages", () => {
    expect(ru.cases.items.map((c) => [c.id, c.published])).toEqual(
      en.cases.items.map((c) => [c.id, c.published]),
    );
  });
});

describe("case images", () => {
  it("every image of a published case exists in public/", async () => {
    const { existsSync } = await import("node:fs");
    for (const c of [...ru.cases.items, ...en.cases.items].filter((c) => c.published)) {
      for (const img of c.images) expect(existsSync(`public${img}`), img).toBe(true);
    }
    for (const c of en.cases.items.filter(c => c.published)) {
      expect(c.images[0]).not.toEqual(ru.cases.items.find(r => r.id === c.id)?.images[0]);
    }
  });
});

it("includes creative and programming services in both languages", () => {
  for (const d of [ru, en]) {
    expect(JSON.stringify(d.services)).toContain("3D");
    expect(JSON.stringify(d.services)).toContain("Python");
  }
});

it("offers eight example conversations in both languages", () => {
  for (const d of [ru, en]) {
    expect(d.solutions.items).toHaveLength(8);
    for (const item of d.solutions.items) {
      expect(item.messages.length).toBeGreaterThanOrEqual(3);
      expect(item.messages.length).toBeLessThanOrEqual(4);
    }
  }
});
