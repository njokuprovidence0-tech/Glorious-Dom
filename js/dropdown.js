const btn = document.getElementById('menuBtn');
const list = document.getElementById('menuList');

btn.addEventListener('click', (e) => {
  e.stopPropagation();
  list.classList.toggle('show');
});
document.addEventListener('click', () => list.classList.remove('show'));


const toast = document.getElementById('toast');
let timer;

document.querySelectorAll('.btnx').forEach((btn)=> {
  btn.addEventListener('click', () => {
    toast.classList.add('show');
    clearTimeout(timer);
    timer = setTimeout(() => {
      toast.classList.remove('show')
    }, 2500);
  });
});