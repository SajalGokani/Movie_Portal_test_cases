import { render, screen } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import "@testing-library/jest-dom";
import MovieList from "./MovieList";

// Mock MovieCard component
vi.mock("./MovieCard", () => ({
  default: ({ movie, onSelectMovie }) => (
    <div
      data-testid="movie-card"
      onClick={() => onSelectMovie(movie)}
    >
      {movie.title}
    </div>
  )
}));

describe("MovieList Component", () => {

  const mockMovies = [
    { id: 1, title: "Inception" },
    { id: 2, title: "Interstellar" },
    { id: 3, title: "The Matrix" }
  ];

  it("renders all movie cards", () => {
    render(<MovieList movies={mockMovies} onSelectMovie={vi.fn()} />);

    const cards = screen.getAllByTestId("movie-card");

    expect(cards.length).toBe(3);
  });

  it("displays movie titles", () => {
    render(<MovieList movies={mockMovies} onSelectMovie={vi.fn()} />);

    expect(screen.getByText("Inception")).toBeInTheDocument();
    expect(screen.getByText("Interstellar")).toBeInTheDocument();
    expect(screen.getByText("The Matrix")).toBeInTheDocument();
  });

  it("calls onSelectMovie when a movie is clicked", () => {
    const mockSelect = vi.fn();

    render(<MovieList movies={mockMovies} onSelectMovie={mockSelect} />);

    const firstCard = screen.getByText("Inception");
    firstCard.click();

    expect(mockSelect).toHaveBeenCalledWith(mockMovies[0]);
  });

  it("renders empty list when no movies are provided", () => {
    render(<MovieList movies={[]} onSelectMovie={vi.fn()} />);

    const cards = screen.queryAllByTestId("movie-card");

    expect(cards.length).toBe(0);
  });

});