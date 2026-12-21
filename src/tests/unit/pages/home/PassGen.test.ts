import { describe, it, expect } from "vitest";
import {
  buildCharPool,
  buildConfig,
  generatePassword,
  letters,
  numbers,
  symbols,
} from "../../../../scripts/pages/home/PassGen";

describe("getConfig", () => {
  it("should build a valid config", () => {
    const formData = new FormData();
    formData.append("length", "10");
    formData.append("use-numbers", "true");
    formData.append("use-symbols", "true");

    const config = buildConfig(formData);

    expect(config).toHaveLength(10);
    expect(config.useNumbers).toBe(true);
    expect(config.useSymbols).toBe(true);
  });
});

describe("buildCharPool", () => {
  it("Should build only letters", () => {
    const result = buildCharPool({
      length: 15,
      useNumbers: false,
      useSymbols: false,
    });

    expect(result).toEqual(letters);
  });

  it("should build letters and numbers", () => {
    const result = buildCharPool({
      length: 15,
      useNumbers: true,
      useSymbols: false,
    });

    expect(result).toEqual([...letters, ...numbers]);
  });

  it("should build letters and symbols", () => {
    const result = buildCharPool({
      length: 15,
      useNumbers: false,
      useSymbols: true,
    });

    expect(result).toEqual([...letters, ...symbols]);
  });

  it("should build letters, numbers and symbols", () => {
    const result = buildCharPool({
      length: 15,
      useNumbers: true,
      useSymbols: true,
    });

    expect(result).toEqual([...letters, ...numbers, ...symbols]);
  });
});

describe("generatePassword", () => {
  it("should generate a zero-index password", () => {
    const result = generatePassword({ ...GEN_CONFIG, length: 10 }, () => 0);

    expect(result[0]).toBe(letters[0]);
    expect(result).toHaveLength(10);
  });

  it("should generate a middle-index password", () => {
    const result = generatePassword({ ...GEN_CONFIG, length: 5 }, () => 0.5);

    expect(result[0]).toBe(letters[Math.floor(letters.length / 2)]);
    expect(result).toHaveLength(5);
  });

  it("should generate a last-index password", () => {
    const result = generatePassword(
      { ...GEN_CONFIG, length: 7 },
      () => 0.999999,
    );

    expect(result[0]).toBe(letters[letters.length - 1]);
    expect(result).toHaveLength(7);
  });
});

const GEN_CONFIG = {
  useNumbers: false,
  useSymbols: false,
};
