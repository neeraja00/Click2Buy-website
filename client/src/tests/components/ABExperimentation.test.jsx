import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import React from "react";

/**
 * A/B Testing & Web Experimentation QA Verification Suite
 * Aligned with Wingify / VWO Web Experimentation & Telemetry Standards
 */

// Simulated VWO-Style Dynamic Variation Component for E-Commerce Banner / CTA
function ExperimentBanner({ experimentKey, defaultHeading, variationHeading, onConversion }) {
  const [variation, setVariation] = React.useState("control");

  React.useEffect(() => {
    // 1. Check user bucketing in localStorage
    const savedBucket = localStorage.getItem(`exp_${experimentKey}`);
    if (savedBucket) {
      setVariation(savedBucket);
    } else {
      // 2. Deterministic 50/50 bucketing
      const assigned = Math.random() < 0.5 ? "control" : "variation_1";
      localStorage.setItem(`exp_${experimentKey}`, assigned);
      setVariation(assigned);
    }
  }, [experimentKey]);

  const handleCtaClick = () => {
    // Fire analytics beacon
    if (navigator.sendBeacon) {
      navigator.sendBeacon(
        "/api/analytics/track",
        JSON.stringify({ experiment: experimentKey, variation, event: "cta_click" })
      );
    }
    if (onConversion) onConversion(variation);
  };

  return (
    <div data-testid="experiment-container" className="banner">
      <h1 data-testid="banner-heading">
        {variation === "variation_1" ? variationHeading : defaultHeading}
      </h1>
      <button data-testid="experiment-cta" onClick={handleCtaClick}>
        {variation === "variation_1" ? "Claim 20% Discount" : "Shop Now"}
      </button>
      <span data-testid="variation-badge">Active: {variation}</span>
    </div>
  );
}

describe("Web Experimentation & Telemetry QA Suite (Wingify / VWO Standard)", () => {
  beforeEach(() => {
    localStorage.clear();
    vi.restoreAllMocks();
  });

  afterEach(() => {
    localStorage.clear();
  });

  it("renders Control variation by default when bucketed to control", () => {
    localStorage.setItem("exp_hero_banner", "control");

    render(
      <ExperimentBanner
        experimentKey="hero_banner"
        defaultHeading="Welcome to Click2Buy"
        variationHeading="Exclusive Flash Deals"
      />
    );

    expect(screen.getByTestId("banner-heading")).toHaveTextContent("Welcome to Click2Buy");
    expect(screen.getByTestId("experiment-cta")).toHaveTextContent("Shop Now");
    expect(screen.getByTestId("variation-badge")).toHaveTextContent("Active: control");
  });

  it("renders Variation 1 with modified DOM and CTA when bucketed to variation_1", () => {
    localStorage.setItem("exp_hero_banner", "variation_1");

    render(
      <ExperimentBanner
        experimentKey="hero_banner"
        defaultHeading="Welcome to Click2Buy"
        variationHeading="Exclusive Flash Deals"
      />
    );

    expect(screen.getByTestId("banner-heading")).toHaveTextContent("Exclusive Flash Deals");
    expect(screen.getByTestId("experiment-cta")).toHaveTextContent("Claim 20% Discount");
    expect(screen.getByTestId("variation-badge")).toHaveTextContent("Active: variation_1");
  });

  it("persists assigned variation in localStorage for returning users", () => {
    vi.spyOn(Math, "random").mockReturnValue(0.8); // Triggers variation_1

    render(
      <ExperimentBanner
        experimentKey="checkout_promo"
        defaultHeading="Standard Checkout"
        variationHeading="Express 1-Click Checkout"
      />
    );

    expect(localStorage.getItem("exp_checkout_promo")).toBe("variation_1");
  });

  it("dispatches telemetry beacon tracking on conversion CTA click", async () => {
    const user = userEvent.setup();
    localStorage.setItem("exp_hero_banner", "variation_1");
    const onConversionMock = vi.fn();
    const sendBeaconMock = vi.fn();
    Object.defineProperty(navigator, "sendBeacon", {
      value: sendBeaconMock,
      writable: true,
      configurable: true,
    });

    render(
      <ExperimentBanner
        experimentKey="hero_banner"
        defaultHeading="Welcome to Click2Buy"
        variationHeading="Exclusive Flash Deals"
        onConversion={onConversionMock}
      />
    );

    const cta = screen.getByTestId("experiment-cta");
    await user.click(cta);

    expect(onConversionMock).toHaveBeenCalledWith("variation_1");
    expect(sendBeaconMock).toHaveBeenCalledWith(
      "/api/analytics/track",
      expect.stringContaining('"variation":"variation_1"')
    );
  });
});
