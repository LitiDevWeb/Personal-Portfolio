import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import App from "./App";

beforeEach(() => {
  window.localStorage.clear();
});

test("renders every main section of the single page", () => {
  render(<App />);

  ["about", "experience", "skills", "projects", "certifications", "contact"]
    .map((id) => document.getElementById(id))
    .forEach((node) => expect(node).not.toBeNull());

  expect(screen.getAllByText(/Litissia Hadjout/).length).toBeGreaterThan(0);
  expect(
    document.querySelector(".nav__brand-text small")
  ).toHaveTextContent("Développeuse Full Stack");
  expect(screen.getAllByText(/Invest Plus/).length).toBeGreaterThan(0);
  expect(document.querySelector(".footer")).not.toBeNull();
});

test("blocks an empty contact submission and shows field errors", () => {
  render(<App />);

  fireEvent.click(screen.getByRole("button", { name: /Envoyer le message/i }));

  expect(screen.getByText("Merci d’indiquer votre nom.")).toBeInTheDocument();
  expect(
    screen.getByText("Merci d’indiquer un e-mail valide.")
  ).toBeInTheDocument();
});

test("switches the whole interface to English", () => {
  render(<App />);

  fireEvent.click(screen.getAllByLabelText(/Switch to English/i)[0]);

  expect(screen.getByLabelText("Name")).toBeInTheDocument();
  expect(screen.getByLabelText("Message")).toBeInTheDocument();
});

test("answers a CV question in the floating assistant", async () => {
  render(<App />);

  fireEvent.click(screen.getByRole("button", { name: /Ouvrir l’assistant/i }));

  expect(
    screen.getByText(/Je suis l’assistant de Litissia/i)
  ).toBeInTheDocument();

  fireEvent.change(screen.getByLabelText("Posez votre question…"), {
    target: { value: "Quelles sont ses compétences ?" },
  });
  fireEvent.click(
    screen.getByRole("button", { name: /Envoyer la question/i })
  );

  await waitFor(
    () =>
      expect(
        screen.getByText(/Ses compétences, par domaine/i)
      ).toBeInTheDocument(),
    { timeout: 3000 }
  );
});

test("answers in English once the site is switched", async () => {
  render(<App />);

  fireEvent.click(screen.getAllByLabelText(/Switch to English/i)[0]);
  fireEvent.click(screen.getByRole("button", { name: /Open the assistant/i }));

  expect(
    screen.getByText(/I’m Litissia’s assistant/i)
  ).toBeInTheDocument();

  fireEvent.change(screen.getByLabelText("Ask your question…"), {
    target: { value: "How can I contact her?" },
  });
  fireEvent.click(screen.getByRole("button", { name: /Send the question/i }));

  await waitFor(
    () => expect(screen.getByText(/How to reach her/i)).toBeInTheDocument(),
    { timeout: 3000 }
  );
});
