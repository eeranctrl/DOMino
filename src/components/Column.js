import Card from "./Card.js";
import { createElement } from '../utils/render.js';

const columnsList = document.querySelector('.columns__list');
const createColumn = document.getElementById('create_column').parentElement;

class Column {
  static placeholder = null;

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
    createColumn.before(this.columnsItem);

    this.cardCreateBtn.addEventListener('click', (event) => this.createCard());
    
    const createPlaceholder = () => createElement('li', {className: 'placeholder'});
    const movePlaceholder = (event) => {
      event.preventDefault();
      
      const cards = this.cardsList;
      const existingPlaceholder = document.querySelector('.placeholder');
      
      if (existingPlaceholder) {
        const placeholderRect = Column.placeholder.getBoundingClientRect;
        if (event.clientY >= placeholderRect.top && event.clientY <= placeholderRect.bottom) return;
      };
  
      for (const card of cards.children) {
        if (event.clientY <= card.getBoundingClientRect().bottom) {
          if (card === Column.placeholder) return;
          if (existingPlaceholder) existingPlaceholder.remove();
          if (card === Card.dragged || card.previousElementSibling === Card.dragged) return;
          card.before(Column.placeholder = createPlaceholder());
          return;
        };
      };
      if (cards.lastElementChild === Card.dragged) return;
      if (existingPlaceholder) existingPlaceholder.remove();
      cards.append(Column.placeholder = createPlaceholder());
    };
    this.columnsItem.addEventListener('dragover', (event) => movePlaceholder(event));
    this.columnsItem.addEventListener('drop', (event) => {
      event.preventDefault();
      const existingPlaceholder = document.querySelector('.placeholder');
      if (!existingPlaceholder) return;
      Card.dragged.parentNode.removeChild(Card.dragged);
      Column.placeholder.before(Card.dragged);
      Column.placeholder.remove();
    });
  };

  createCard() {
    const name = prompt('New Name');
    const card = new Card(name, this);
    return card;
  };
};

export default Column;