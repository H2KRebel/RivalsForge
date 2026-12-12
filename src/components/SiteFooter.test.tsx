import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { SiteFooter } from "./SiteFooter";

describe("SiteFooter", () => {
  it("shows the fan-project disclaimer", () => {
    render(<SiteFooter />);
    expect(screen.getByText(/unofficial fan project/i)).toBeInTheDocument();
  });
});
