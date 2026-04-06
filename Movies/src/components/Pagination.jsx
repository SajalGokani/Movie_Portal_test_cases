function Pagination({ page, setPage }) {

  //component for going to the next page of results
  return (
    <div className="pagination">

      <button
        disabled={page === 1}
        onClick={() => setPage(page - 1)}
      >
        Previous
      </button>

      <span>Page {page}</span>

      <button onClick={() => setPage(page + 1)}>
        Next
      </button>

    </div>
  );
}

export default Pagination;