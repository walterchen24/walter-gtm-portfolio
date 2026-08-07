import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import CopyButton from "@/components/ui/CopyButton";

function mockClipboard(writeText: (text: string) => Promise<void>) {
  Object.defineProperty(navigator, "clipboard", {
    value: { writeText },
    configurable: true,
  });
}

describe("CopyButton", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    cleanup();
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it("copies the text, announces success, keeps focus, then reverts after the timeout", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    mockClipboard(writeText);

    render(<CopyButton getText={() => "the brief text"} idleLabel="Copy brief" />);
    const button = screen.getByRole("button", { name: "Copy brief" });
    button.focus();

    await act(async () => {
      fireEvent.click(button);
      await Promise.resolve();
      await Promise.resolve();
    });

    expect(writeText).toHaveBeenCalledWith("the brief text");
    expect(button).toHaveTextContent("Copied");
    expect(screen.getByText("Brief copied to clipboard")).toBeInTheDocument();
    expect(document.activeElement).toBe(button);

    await act(async () => {
      vi.advanceTimersByTime(2000);
    });

    expect(button).toHaveTextContent("Copy brief");
  });

  it("shows a manual-copy message when the clipboard write fails", async () => {
    const writeText = vi.fn().mockRejectedValue(new Error("denied"));
    mockClipboard(writeText);

    render(<CopyButton getText={() => "the brief text"} />);
    const button = screen.getByRole("button");

    await act(async () => {
      fireEvent.click(button);
      await Promise.resolve();
      await Promise.resolve();
    });

    expect(
      screen.getByText("Copy failed. Select the text manually."),
    ).toBeInTheDocument();
    expect(button).toHaveTextContent("Copy");
  });
});
