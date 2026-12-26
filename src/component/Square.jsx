const Square = ({ value, onClick, isWinningSquare }) => {
  const colorClassName = value === `X` ? `text-green` : `text-orange`;
  const winningClassName = isWinningSquare ? `winning` : ``;

  return (
    <button
      type="button"
      className={`square ${colorClassName} ${winningClassName}`}
      onClick={onClick}
    >
      {/* Un span isolé permet d'animer le pion sans transformer le bouton. */}
      {value ? (
        <span className={`mark ${value === 'X' ? 'mark-x' : 'mark-o'}`}>
          {value}
        </span>
      ) : null}
    </button>
  );
};

export default Square;
