import { fireEvent, render, screen, within } from "@testing-library/react";
import { expect, it } from "vitest";

import { Trust } from "@/components/powerboard/Trust";

it("updates the savings and remaining bill as the user edits the amount", () => {
  render(<Trust />);
  const field = screen.getByRole("textbox", { name: "우리집 지난달 월 전기요금을 입력해보세요" });

  fireEvent.change(field, { target: { value: "100,000" } });
  expect(screen.getByText(/7,100/)).toBeInTheDocument();
  expect(screen.getByText(/92,900/)).toBeInTheDocument();

  fireEvent.change(field, { target: { value: "200000" } });
  expect(screen.getByText(/14,200/)).toBeInTheDocument();
  expect(screen.getByText(/185,800/)).toBeInTheDocument();

  fireEvent.change(field, { target: { value: "" } });
  expect(screen.queryByText(/185,800/)).not.toBeInTheDocument();
});

it("shares the amount between the keypad, input field and result", () => {
  render(<Trust />);
  const field = screen.getByRole("textbox", { name: "우리집 지난달 월 전기요금을 입력해보세요" });
  const keypad = within(screen.getByRole("group", { name: "계산기 숫자판" }));

  fireEvent.change(field, { target: { value: "10,000" } });
  fireEvent.click(keypad.getByRole("button", { name: "0" }));
  expect(field).toHaveValue("100,000");
  const savings = screen.getByText("7,100");
  expect(savings.parentElement).toHaveTextContent("이번 달 우리집 예상 절감액은 7,100원이고, 절감 후 예상 전기요금은 92,900원입니다.");
  expect(savings).toHaveClass("text-brand-red");
  expect(screen.getByText("92,900")).toHaveClass("text-brand-red");

  fireEvent.click(keypad.getByRole("button", { name: "마지막 자리 지우기" }));
  expect(field).toHaveValue("10,000");
  fireEvent.click(keypad.getByRole("button", { name: "전체 지우기" }));
  expect(field).toHaveValue("");
  expect(screen.queryByText(/92,900/)).not.toBeInTheDocument();
});
