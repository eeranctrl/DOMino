import Column from "./components/Column.js";

const createNewColumnBtn = document.getElementById('create_column');

const createNewColumn = () => {
  const name = prompt('New name');

  const newColumn = new Column(name);
};

createNewColumnBtn.addEventListener('click', () => createNewColumn())