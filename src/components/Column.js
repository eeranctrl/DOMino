import Card from "./Card.js";
import { createElement } from '../utils/render.js';

const columnsList = document.querySelector('.columns__list');

class Column {
  constructor(name) {
    this.name = name;
    this.cards = [];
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
    this.columnsItem.addEventListener('dragover', (event) => {
      event.preventDefault();
    });
    this.columnsItem.addEventListener('drop', (event) => {
      event.preventDefault();
      Card.dragged.parentNode.removeChild(Card.dragged);
      this.cardsList.append(Card.dragged);
    });
  };

  createCard() {
    const name = prompt('New Name');
    const card = new Card(name, this);
    return card;
  };
};

export default Column;