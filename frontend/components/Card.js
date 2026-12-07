import { createElement } from '../utils/render.js';

class Card {
  static dragged = null;
  constructor({id = crypto.randomUUID(), name, isChecked = false}, column) {
    this.id = id;
    this.name = name;
    this.isChecked = isChecked;
    this.column = column;
    this.#render();
  };

  #render() {
    this.p = createElement('p', {textContent: this.name});
    this.input = createElement('input', {attributes: {type: 'checkbox'}});
    this.columnCard = createElement('div', {className: 'column__card'}, [this.input, this.p]);
    this.columnCardItem = createElement('li', {className: 'column__card-item', attributes: {draggable: true}}, [this.columnCard]);
    this.column.cardsList.append(this.columnCardItem);

    this.input.addEventListener('change', (event) => this.setChecked(event.target.checked));
    this.columnCardItem.addEventListener('dragstart', (event) => {
      // event.dataTransfer.effectAllowed = 'move';
      Card.dragged = event.target;
    });
  };

  setChecked(state) {
    if (state === true) return this.columnCardItem.classList.add('card-done-state');
    if (state === false) return this.columnCardItem.classList.remove('card-done-state');
  };

  remove() {
    this.columnCardItem.parentNode.removeChild(this.columnCardItem);
  };
};

export default Card;