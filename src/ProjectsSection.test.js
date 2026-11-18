import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import App from "./App";

test("academic filter lists Careline then Auctions and no personal filter exists", () => {
  render(<App />);

  expect(screen.queryByRole("button", { name: "Personnel" })).toBeNull();

  fireEvent.click(screen.getByRole("button", { name: "Académique" }));

  const names = [...document.querySelectorAll(".proj__name")].map(
    (node) => node.textContent
  );
  expect(names).toEqual(["Careline", "Auctions Website"]);
  expect(document.querySelector(".visual--auctions")).not.toBeNull();
});
