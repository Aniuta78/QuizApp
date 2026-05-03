function Restart({ index, numQuestions, dispatch }) {
  if (index === numQuestions - 1)
    return (
      <button
        className="btn btn-ui"
        onClick={() => dispatch({ type: "restart" })}
      >
        Restart
      </button>
    );
}

export default Restart;
