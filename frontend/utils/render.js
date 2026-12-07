export const createElement = (tag, options = {}, childs = []) => {
  const element = document.createElement(tag);
  if (options.className) element.className = options.className;
  if (options.textContent) element.textContent = options.textContent;
  if (options.attributes) Object.entries(options.attributes).forEach(([key, value]) => element.setAttribute(key, value));
  element.append(...childs);
  return element;
};