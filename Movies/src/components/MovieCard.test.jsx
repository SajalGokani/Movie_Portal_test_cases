import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import "@testing-library/jest-dom";
import MovieCard from "./MovieCard";

describe("MovieCard Component", () => {

  // Mock movie data
  const mockMovie = {
    id: 1,
    title: "Inception",
    poster_path: "/test.jpg",
    release_date: "2010-07-16",
    vote_average: 8.8
  };

  it("renders movie details correctly", () => {
    render(<MovieCard movie={mockMovie} onSelectMovie={vi.fn()} />);

    // Title
    expect(screen.getByText("Inception")).toBeInTheDocument();

    // Year (from release_date)
    expect(screen.getByText("Year: 2010")).toBeInTheDocument();

    // Rating
    expect(screen.getByText("Rating: 8.8")).toBeInTheDocument();

    // Image
    const img = screen.getByRole("img");
    expect(img).toBeInTheDocument();
    expect(img.src).toContain(mockMovie.poster_path);
  });

  it("calls onSelectMovie when card is clicked", () => {
    const mockSelect = vi.fn();

    render(<MovieCard movie={mockMovie} onSelectMovie={mockSelect} />);

    const card = screen.getByText("Inception").closest(".movieCard");

    fireEvent.click(card);

    expect(mockSelect).toHaveBeenCalledWith(mockMovie);
  });

  it("handles missing release date safely", () => {
    const movieWithoutDate = {
      ...mockMovie,
      release_date: null
    };

    render(<MovieCard movie={movieWithoutDate} onSelectMovie={vi.fn()} />);

    // Should not crash and still render
    expect(screen.getByText("Inception")).toBeInTheDocument();
  });

});