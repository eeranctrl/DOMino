const STORAGE_KEY = 'board';

const defaultState = {
  columns: [],
};

const loadState = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(defaultState);

    const parsed = JSON.parse(raw);
    if (!parsed || !Array.isArray(parsed.columns)) {
      return structuredClone(defaultState);
    }

    return parsed;
  } catch (err) {
    console.log(err);
    return structuredClone(defaultState);
  };
};

const saveState = (state) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
};


const createReactiveObject = (target, onChange) => {
  return new Proxy(target, {
    get(target, prop, receiver) {
      const value = Reflect.get(target, prop, receiver);
      if (typeof value === 'object' && value !== null) {
        return createReactiveObject(value, onChange);
      };
      return value;
    },
    set(target, prop, value, receiver) {
      const result = Reflect.set(target, prop, value, receiver);
      onChange();
      return result;
    }
  });
};

const rawBoardState = loadState();
const boardState = createReactiveObject(rawBoardState, () => saveState(boardState));
export default boardState;