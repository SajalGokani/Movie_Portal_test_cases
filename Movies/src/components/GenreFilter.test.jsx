import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import { describe, it, expect, vi } from "vitest";
import GenreFilter from "./GenreFilter";

describe("GenreFilter Component", () => {

  it("renders dropdown with all genre options", () => {
    render(<GenreFilter setGenre={vi.fn()} />);

    const select = screen.getByRole("combobox");
    expect(select).toBeInTheDocument();

    expect(screen.getByText("All Genres")).toBeInTheDocument();
    expect(screen.getByText("Action")).toBeInTheDocument();
    expect(screen.getByText("Comedy")).toBeInTheDocument();
    expect(screen.getByText("Drama")).toBeInTheDocument();
    expect(screen.getByText("Horror")).toBeInTheDocument();
  });

  it("calls setGenre when user selects a genre", () => {
    const mockSetGenre = vi.fn();

    render(<GenreFilter setGenre={mockSetGenre} />);

    const select = screen.getByRole("combobox");

    fireEvent.change(select, { target: { value: "28" } });

    expect(mockSetGenre).toHaveBeenCalledWith("28");
  });

  it("calls setGenre with empty string when 'All Genres' is selected", () => {
    const mockSetGenre = vi.fn();

    render(<GenreFilter setGenre={mockSetGenre} />);

    const select = screen.getByRole("combobox");

    fireEvent.change(select, { target: { value: "" } });

    expect(mockSetGenre).toHaveBeenCalledWith("");
  });

});