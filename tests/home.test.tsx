import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import Home from "@/app/[locale]/page";
describe("home", () => {
  it("shows hero, projects and quote in French", async () => {
    render(await Home({ params: Promise.resolve({ locale: "fr" }) }));
    expect(
      screen.getByRole("heading", { name: /produits complexes/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Nucleus UI" }),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/simplicité est la sophistication/i),
    ).toBeInTheDocument();
    expect(screen.queryByText(/WhatsApp/i)).not.toBeInTheDocument();
  });

  it("shows the English home with skills and contact", async () => {
    render(await Home({ params: Promise.resolve({ locale: "en" }) }));
    expect(
      screen.getByRole("heading", { name: /complex products/i }),
    ).toBeInTheDocument();
    expect(screen.getAllByText("Claude Code")[0]).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Email" })).toHaveAttribute(
      "href",
      "mailto:mauline.yoann@gmail.com",
    );
  });
});
