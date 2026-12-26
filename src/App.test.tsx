import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import App from "./App";

test("renders the home page", () => {
	render(
		<MemoryRouter>
			<App />
		</MemoryRouter>,
	);
	expect(screen.getByText("Quintanilla")).toBeInTheDocument();
});

describe("GitHub Pages base path", () => {
	test("Vite base is the project path", () => {
		expect(import.meta.env.BASE_URL).toBe("/portfolio/");
	});

	test("routes resolve under the basename", () => {
		render(
			<MemoryRouter
				basename={import.meta.env.BASE_URL}
				initialEntries={["/portfolio/contact"]}
			>
				<App />
			</MemoryRouter>,
		);
		expect(screen.getByText("Information")).toBeInTheDocument();
	});
});
