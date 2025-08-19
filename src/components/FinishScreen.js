function FinishScreen({ points, highscore, dispatch }) {
  //   console.log(maxPossibelPoints);
  //   const perecntage = (points / maxPossibelPoints) * 100;
  //   let emoji;
  //   if (perecntage === 100) emoji = "🥇";
  //   if (perecntage >= 80 && perecntage < 100) emoji = "🥈";
  //   if (perecntage >= 50 && perecntage < 80) emoji = "🥉";
  //   if (perecntage >= 0 && perecntage < 50) emoji = "😢";
  //   if (perecntage === 0) emoji = "😭";
  return (
    <>
      <p className="result">
        You scored <strong>{points}</strong> out of 280
      </p>
      <p className="highscore">Highscore : {highscore}</p>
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
