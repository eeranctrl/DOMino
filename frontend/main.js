import Column from "./components/Column.js";
import boardState from "./utils/boardStorage.js";

const createNewColumnBtn = document.getElementById('create_column');

const createNewColumn = () => {
  const name = prompt('New name');

  const newColumn = new Column({
    name
  });
};

const renderBoard = () => {
  for (const column of boardState.columns) {
    new Column({
      id: column.id,
      name: column.name,
      cards: column.cards
    }, { persist: false });
  };
};

renderBoard();

createNewColumnBtn.addEventListener('click', () => createNewColumn())