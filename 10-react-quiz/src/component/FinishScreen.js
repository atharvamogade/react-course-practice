function FinishScreen({ points, totalPossiblePoints, highscore, dispatch }) {
  const totalScorePercent = (points / totalPossiblePoints) * 100;
  let emoji;
  if (totalScorePercent === 100) emoji = "🥇";
  if (totalScorePercent >= 80 && totalScorePercent < 100) emoji = "🥳";
  if (totalScorePercent >= 50 && totalScorePercent < 80) emoji = "🙂";
  if (totalScorePercent >= 0 && totalScorePercent < 50) emoji = "🤨";
  if (totalScorePercent === 0) emoji = "😨";
  return (
    <>
      <p className="result">
        <span>{emoji}</span>You scored <strong>{points}</strong> out of{" "}
        {totalPossiblePoints} ({Math.ceil(totalScorePercent)}%)
      </p>
      <p className="highscore">(Highscore: {highscore} points)</p>
      <button
        className="btn btn-ui"
        onClick={() => dispatch({ type: "restart" })}
      >
        Restart Quiz
      </button>
    </>
  );
}

export default FinishScreen;
