import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import App from "./App";

test("renders the home page", () => {
	render(
		<MemoryRouter>
			<App />
		</MemoryRouter>
	);
	expect(screen.getByText("Quintanilla")).toBeInTheDocument();
});

test("TEST: intentionally failing test to verify CI", () => {
	expect(1 + 1).toBe(3);
});
