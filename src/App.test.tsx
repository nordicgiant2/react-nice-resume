import { render, screen, waitForElementToBeRemoved, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import App from "./App";

describe("Portfolio App", () => {
  it("renders a single main h1 heading and primary landmarks without exposing PII", () => {
    render(<App />);

    const headings = screen.getAllByRole("heading", { level: 1 });
    expect(headings).toHaveLength(1);
    expect(screen.getByRole("main")).toBeInTheDocument();
    expect(screen.getByRole("navigation", { name: /primary/i })).toBeInTheDocument();

    // Privacy guard: street address and phone must never appear
    expect(screen.queryByText(/DDU Colony/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/9770304549/)).not.toBeInTheDocument();
  });

  it("opens the case study drawer, inspects SVG nodes, and closes with Escape", async () => {
    const user = userEvent.setup();
    render(<App />);

    const inspectButtons = screen.getAllByRole("button", { name: /inspect architecture/i });
    expect(inspectButtons.length).toBeGreaterThanOrEqual(1);

    await user.click(inspectButtons[0]);

    const dialog = screen.getByRole("dialog");
    expect(dialog).toBeInTheDocument();
    expect(window.location.hash).toBe("#work/case-study-slot-01");

    const dbNode = within(dialog).getByRole("button", { name: /inspect primary db/i });
    await user.click(dbNode);
    expect(dbNode).toHaveAttribute("aria-pressed", "true");
    expect(within(dialog).getByText(/SQL \/ Pool/i)).toBeInTheDocument();

    await user.keyboard("{Escape}");
    await waitForElementToBeRemoved(() => screen.queryByRole("dialog"));
    expect(window.location.hash).toBe("#work");
  });

  it("copies the direct email address when clicking Copy email", async () => {
    const user = userEvent.setup();
    const writeText = vi.spyOn(navigator.clipboard, "writeText").mockResolvedValue(undefined);
    render(<App />);

    const copyBtn = screen.getByRole("button", { name: /copy harshdubey1011@gmail.com/i });
    await user.click(copyBtn);

    expect(writeText).toHaveBeenCalledWith("harshdubey1011@gmail.com");
    expect(await screen.findByText("Copied")).toBeInTheDocument();
    expect(screen.getByRole("status")).toHaveTextContent(
      "harshdubey1011@gmail.com copied to clipboard.",
    );
    writeText.mockRestore();
  });
});
