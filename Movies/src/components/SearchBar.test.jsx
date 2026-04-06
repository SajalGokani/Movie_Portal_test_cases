import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import "@testing-library/jest-dom";
import SearchBar from "./SearchBar";

describe("SearchBar Component", () => {

  it("renders input and button", () => {
    render(<SearchBar onSearch={vi.fn()} />);

    const input = screen.getByPlaceholderText("Search movie title...");
    const button = screen.getByText("Search");

    expect(input).toBeInTheDocument();
    expect(button).toBeInTheDocument();
  });

  it("updates input value when typing", () => {
    render(<SearchBar onSearch={vi.fn()} />);

    const input = screen.getByPlaceholderText("Search movie title...");

    fireEvent.change(input, { target: { value: "Inception" } });

    expect(input.value).toBe("Inception");
  });

  it("calls onSearch with input value when button is clicked", () => {
    const mockSearch = vi.fn();
    render(<SearchBar onSearch={mockSearch} />);

    const input = screen.getByPlaceholderText("Search movie title...");
    const button = screen.getByText("Search");

    fireEvent.change(input, { target: { value: "Matrix" } });
    fireEvent.click(button);

    expect(mockSearch).toHaveBeenCalledWith("Matrix");
  });

  it("can handle empty input", () => {
    const mockSearch = vi.fn();
    render(<SearchBar onSearch={mockSearch} />);

    const button = screen.getByText("Search");

    fireEvent.click(button);

    expect(mockSearch).toHaveBeenCalledWith("");
  });

});