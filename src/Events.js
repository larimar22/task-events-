export function createButton() {
  const button = document.createElement('button');
  button.textContent = 'Удали меня';
  button.addEventListener('click', () => {
    button.remove();
  });
  document.body.append(button);
}

export function createArrList(arr) {
  const ul = document.createElement('ul');
  arr.forEach((item) => {
    const li = document.createElement('li');
    li.textContent = item;
    li.addEventListener('mouseenter', () => {
      li.setAttribute('title', item);
    });
    ul.append(li);
  });
  document.body.append(ul);
}

export function createLink() {
  const a = document.createElement('a');
  a.href = 'https://tensor.ru/';
  a.textContent = 'tensor';
  let clicked = false;
  a.addEventListener('click', (e) => {
    if (!clicked) {
      e.preventDefault();
      a.textContent += ` ${a.href}`;
      clicked = true;
    }
  });
  document.body.append(a);
}

export function createList() {
  const ul = document.createElement('ul');
  const li = document.createElement('li');
  li.textContent = 'Пункт';
  ul.append(li);

  const button = document.createElement('button');
  button.textContent = 'Добавить пункт';

  ul.addEventListener('click', (e) => {
    if (e.target.tagName === 'LI') {
      e.target.textContent += '!';
    }
  });

  button.addEventListener('click', () => {
    const newLi = document.createElement('li');
    newLi.textContent = 'Пункт';
    ul.append(newLi);
  });

  document.body.append(ul, button);
}