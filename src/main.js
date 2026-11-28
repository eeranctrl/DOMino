const createNewColumnBtn = document.getElementById('create_column');
const columnsList = document.querySelector('.columns__list');

const createNewColumn = () => {
  const name = prompt('New name');

  const newColumn = new Column(name);
};

createNewColumnBtn.addEventListener('click', () => createNewColumn())

const createElement = (tag, options = {}, childs = []) => {
  const element = document.createElement(tag);
  if (options.className) element.className = options.className;
  if (options.textContent) element.textContent = options.textContent;
  if (options.attributes) Object.entries(options.attributes).forEach(([key, value]) => element.setAttribute(key, value));
  element.append(...childs);
  return element;
};

const createNewCard = (id) => {
  const name = prompt('New name');

  const newCard = new Card()
};

class Column {
  constructor(name) {
    this.name = name;
    this.#render();
  };

  #render() {
    this.cardCreateBtn = createElement('button', {className: 'column__create-btn'}, [createElement('span'), 'Create new card']);
    this.cardsList = createElement('ul', {className: 'column__cards-list'});
    this.columnName = createElement('p', {textContent: this.name});
    this.columnNameBlock = createElement('div', {className: 'column__name'}, [this.columnName]);
    this.columnContainer = createElement('div', {className: 'column__container'}, [this.columnNameBlock, this.cardsList, this.cardCreateBtn]);
    this.columnsItem = createElement('li', {className: 'columns__item'}, [this.columnContainer]);
    columnsList.append(this.columnsItem);

    this.cardCreateBtn.addEventListener('click', (event) => this.createCard());
  };

  createCard() {
    const name = prompt('New Name');
    const card = new Card(name, this.cardsList);
  };
};

class Card {
  constructor(name, list) {
    this.name = name;
    this.list = list;
    this.#render();
  };

  #render() {
    this.p = createElement('p', {textContent: this.name});
    this.input = createElement('input', {attributes: {type: 'checkbox'}});
    this.columnCard = createElement('div', {className: 'column__card'}, [this.input, this.p]);
    this.columnCardItem = createElement('li', {className: 'column__card-item'}, [this.columnCard]);
    this.list.append(this.columnCardItem);
  };
};

