import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import "@testing-library/jest-dom";
import MovieDetailsModal from "./MovieDetailsModal";

// Mock the API
vi.mock("../services/tmdbApi", () => ({
  getMovieDetails: vi.fn()
}));

import { getMovieDetails } from "../services/tmdbApi";

describe("MovieDetailsModal Component", () => {

  // Mock movie data
  const mockMovie = {
    id: 1,
    title: "Inception",
    release_date: "2010-07-16",
    vote_average: 8.8,
    overview: "A mind-bending thriller"
  };

  beforeEach(() => {
    // Create portal root before each test
    const portalRoot = document.createElement("div");
    portalRoot.setAttribute("id", "portal-root");
    document.body.appendChild(portalRoot);

    vi.clearAllMocks();
  });

  it("fetches and displays movie details", async () => {
    getMovieDetails.mockResolvedValue(mockMovie);

    render(<MovieDetailsModal movieId={1} close={vi.fn()} />);

    // Wait for async data to load
    await waitFor(() => {
      expect(screen.getByText("Inception")).toBeInTheDocument();
    });

    expect(screen.getByText("Release: 2010-07-16")).toBeInTheDocument();
    expect(screen.getByText("Rating: 8.8")).toBeInTheDocument();
    expect(screen.getByText("A mind-bending thriller")).toBeInTheDocument();
  });

  it("calls close when clicking the close button", async () => {
    const mockClose = vi.fn();
    getMovieDetails.mockResolvedValue(mockMovie);

    render(<MovieDetailsModal movieId={1} close={mockClose} />);

    await waitFor(() => screen.getByText("Inception"));

    const button = screen.getByText("X");
    fireEvent.click(button);

    expect(mockClose).toHaveBeenCalled();
  });

  it("calls close when clicking outside modal (overlay)", async () => {
    const mockClose = vi.fn();
    getMovieDetails.mockResolvedValue(mockMovie);

    render(<MovieDetailsModal movieId={1} close={mockClose} />);

    await waitFor(() => screen.getByText("Inception"));

    const overlay = document.querySelector(".modalOverlay");
    fireEvent.click(overlay);

    expect(mockClose).toHaveBeenCalled();
  });

  it("does NOT close when clicking inside modal", async () => {
    const mockClose = vi.fn();
    getMovieDetails.mockResolvedValue(mockMovie);

    render(<MovieDetailsModal movieId={1} close={mockClose} />);

    await waitFor(() => screen.getByText("Inception"));

    const modal = document.querySelector(".modal");
    fireEvent.click(modal);

    expect(mockClose).not.toHaveBeenCalled();
  });

});