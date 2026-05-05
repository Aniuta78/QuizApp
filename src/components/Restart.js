function Restart({ index, numQuestions, dispatch, secondsRemaining }) {
  if (index === numQuestions - 1 || secondsRemaining < 0)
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
