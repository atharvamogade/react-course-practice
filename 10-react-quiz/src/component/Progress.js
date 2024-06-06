function Progress({
  index,
  totalQuestions,
  points,
  totalPossiblePoints,
  answer,
}) {
  return (
    <header className="progress">
      <progress max={totalQuestions} value={index + Number(answer !== null)} />
      <p>
        Question{" "}
        <strong>
          {index + 1} / {totalQuestions}
        </strong>
      </p>
      <p>
        <strong>{points}</strong>/ {totalPossiblePoints}
      </p>
    </header>
  );
}

export default Progress;
