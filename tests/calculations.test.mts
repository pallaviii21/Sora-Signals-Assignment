import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { calculateArbitrageProfit, parseNumericInput } from "../lib/calculations.ts";

function assertCloseTo(actual: number, expected: number, tolerance = 1e-6) {
  assert.ok(
    Math.abs(actual - expected) <= tolerance,
    `Expected ${actual} to be within ${tolerance} of ${expected}`
  );
}

describe("calculateArbitrageProfit", () => {
  it("calculates normal positive profit accurately with identical fee rates", () => {
    const result = calculateArbitrageProfit({
      tradeAmount: 5000,
      buyPrice: 100,
      sellPrice: 102,
      buyFeePct: 0.1,
      sellFeePct: 0.1,
      withdrawalFeeUsd: 2.5,
      networkFeeUsd: 1.5,
    });

    assert.equal(result.isValid, true);
    assertCloseTo(result.quantity, 50);
    assertCloseTo(result.grossProceeds, 5100);
    assertCloseTo(result.grossSpreadPct, 2);
    assertCloseTo(result.grossProfit, 100);
    assertCloseTo(result.buyFee, 5);
    assertCloseTo(result.sellFee, 5.1);
    assertCloseTo(result.tradingFees, 10.1);
    assertCloseTo(result.totalFees, 14.1);
    assertCloseTo(result.netProfit, 85.9);
    assertCloseTo(result.netRoiPct, 1.718);
  });

  it("handles different buy and sell fee rates properly", () => {
    const result = calculateArbitrageProfit({
      tradeAmount: 10000,
      buyPrice: 2000,
      sellPrice: 2040,
      buyFeePct: 0.25,
      sellFeePct: 0.05,
      withdrawalFeeUsd: 4,
      networkFeeUsd: 2,
    });

    assert.equal(result.isValid, true);
    assertCloseTo(result.quantity, 5);
    assertCloseTo(result.grossProceeds, 10200);
    assertCloseTo(result.grossProfit, 200);
    assertCloseTo(result.buyFee, 25);
    assertCloseTo(result.sellFee, 5.1);
    assertCloseTo(result.totalFees, 36.1);
    assertCloseTo(result.netProfit, 163.9);
    assertCloseTo(result.netRoiPct, 1.639);
  });

  it("returns negative net profit equal to total fees when gross spread is zero", () => {
    const result = calculateArbitrageProfit({
      tradeAmount: 1000,
      buyPrice: 50,
      sellPrice: 50,
      buyFeePct: 0.1,
      sellFeePct: 0.1,
      withdrawalFeeUsd: 3,
      networkFeeUsd: 1,
    });

    assert.equal(result.isValid, true);
    assert.equal(result.grossSpreadPct, 0);
    assert.equal(result.grossProfit, 0);
    assertCloseTo(result.buyFee, 1);
    assertCloseTo(result.sellFee, 1);
    assertCloseTo(result.totalFees, 6);
    assertCloseTo(result.netProfit, -6);
    assertCloseTo(result.netRoiPct, -0.6);
  });

  it("handles fees exceeding gross profit gracefully with negative net ROI", () => {
    const result = calculateArbitrageProfit({
      tradeAmount: 500,
      buyPrice: 20,
      sellPrice: 20.1,
      buyFeePct: 0.2,
      sellFeePct: 0.2,
      withdrawalFeeUsd: 4.5,
      networkFeeUsd: 2.0,
    });

    assert.equal(result.isValid, true);
    assertCloseTo(result.grossProfit, 2.5);
    assert.ok(result.totalFees > result.grossProfit);
    assert.ok(result.netProfit < 0);
    assert.ok(result.netRoiPct < 0);
  });

  it("rejects zero trade amount without throwing or dividing by zero", () => {
    const result = calculateArbitrageProfit({
      tradeAmount: 0,
      buyPrice: 100,
      sellPrice: 105,
      buyFeePct: 0.1,
      sellFeePct: 0.1,
      withdrawalFeeUsd: 1,
      networkFeeUsd: 1,
    });

    assert.equal(result.isValid, false);
    assert.ok(result.errorMessage?.includes("Trade amount"));
    assert.equal(result.netProfit, 0);
    assert.equal(result.netRoiPct, 0);
  });

  it("rejects invalid numeric inputs, missing fields, and negative values", () => {
    const missing = calculateArbitrageProfit({
      tradeAmount: NaN,
      buyPrice: 100,
      sellPrice: 101,
    });
    assert.equal(missing.isValid, false);

    const zeroPrice = calculateArbitrageProfit({
      tradeAmount: 1000,
      buyPrice: 0,
      sellPrice: 101,
    });
    assert.equal(zeroPrice.isValid, false);

    const negativeFee = calculateArbitrageProfit({
      tradeAmount: 1000,
      buyPrice: 100,
      sellPrice: 101,
      withdrawalFeeUsd: -2,
    });
    assert.equal(negativeFee.isValid, false);

    assert.equal(Number.isNaN(parseNumericInput("")), true);
    assert.equal(Number.isNaN(parseNumericInput("abc")), true);
    assert.equal(parseNumericInput("5,000.50"), 5000.5);
  });
});
