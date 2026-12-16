// @vitest-environment jsdom
import { describe, expect, it } from "vitest";
import { getByRole, getByText } from "@testing-library/dom";
import userEvent from "@testing-library/user-event";
import { setupCounter } from "./counter.js";

describe("Counter App", () => {
  it("starts at 0 and increases count by 1 on each click", async () => {
    const user = userEvent.setup();

    document.body.innerHTML = `
      <p id="countDisplay">0</p>
      <button id="incrementBtn" type="button">Increase +1</button>
    `;

    const button = getByRole(document.body, "button", { name: /increase \+1/i });
    const display = document.getElementById("countDisplay");

    setupCounter(button, display);

    expect(getByText(document.body, "0")).toBeTruthy();

    await user.click(button);
    expect(display.textContent).toBe("1");

    await user.click(button);
    expect(display.textContent).toBe("2");
  });
});
