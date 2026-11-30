import { fireEvent, render, screen } from "@testing-library/react";
import { expect, it } from "vitest";

import { Trust } from "@/components/powerboard/Trust";

it("updates the savings and remaining bill as the user edits the amount", () => {
  render(<Trust />);
  const field = screen.getByRole("textbox", { name: "우리집 지난달 월 전기요금을 입력해보세요" });

  fireEvent.change(field, { target: { value: "100,000" } });
  expect(screen.getByText("₩7,100")).toBeInTheDocument();
  expect(screen.getByText("₩92,900")).toBeInTheDocument();

  fireEvent.change(field, { target: { value: "200000" } });
  expect(screen.getByText("₩14,200")).toBeInTheDocument();
  expect(screen.getByText("₩185,800")).toBeInTheDocument();

  fireEvent.change(field, { target: { value: "" } });
  expect(screen.queryByText("₩185,800")).not.toBeInTheDocument();
});
