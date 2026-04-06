import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import "@testing-library/jest-dom";
import Pagination from "./Pagination";

describe("Pagination Component", () => {

  it("renders current page number", () => {
    render(<Pagination page={2} setPage={vi.fn()} />);

    expect(screen.getByText("Page 2")).toBeInTheDocument();
  });

  it("disables Previous button when on page 1", () => {
    render(<Pagination page={1} setPage={vi.fn()} />);

    const prevButton = screen.getByText("Previous");

    expect(prevButton).toBeDisabled();
  });

  it("calls setPage with page - 1 when Previous is clicked", () => {
    const mockSetPage = vi.fn();

    render(<Pagination page={3} setPage={mockSetPage} />);

    const prevButton = screen.getByText("Previous");
    fireEvent.click(prevButton);

    expect(mockSetPage).toHaveBeenCalledWith(2);
  });

  it("calls setPage with page + 1 when Next is clicked", () => {
    const mockSetPage = vi.fn();

    render(<Pagination page={3} setPage={mockSetPage} />);

    const nextButton = screen.getByText("Next");
    fireEvent.click(nextButton);

    expect(mockSetPage).toHaveBeenCalledWith(4);
  });

  it("Previous button is enabled when page > 1", () => {
    render(<Pagination page={2} setPage={vi.fn()} />);

    const prevButton = screen.getByText("Previous");

    expect(prevButton).not.toBeDisabled();
  });

});