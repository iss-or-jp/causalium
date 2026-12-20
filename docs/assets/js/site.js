const skies = document.querySelectorAll('.sky img');
let current = 0;
document.querySelectorAll('.controls button').forEach((button, i) => {
  button.addEventListener('click', () => {
    skies[current].classList.remove('active');
    current = (current + (i ? 1 : -1) + skies.length) % skies.length;
    skies[current].classList.add('active');
    document.querySelector('.controls output').value =
      [current + 1, skies.length].map(n => String(n).padStart(2, '0')).join('　/　');
  });
});
document.querySelector('.slides').hidden = false;
