// // 1 задание
// let userGuess;
// while (userGuess != 8) {
//     userGuess = prompt("Угадай число от 1 до 10:");
// }
// alert("Ура! Вы ввели 8!");


// // 2 задание

// window.addEventListener('resize', () => {
//     const width = window.innerWidth;
//     const height = window.innerHeight;

//     console.log(`Ширина: ${width}, Высота: ${height}`);
// });


// // 3 задание

// const bold = document.querySelectorAll('b');
// document.body.addEventListener('mouseover', () => {
//     bold.forEach(b => {
//         b.style.color = 'red';
//     });
// });

// document.body.addEventListener('mouseout', () => {
//     bold.forEach(b => {
//         b.style.color = 'black';
//     });
// });


// // 4 задание

// function getAttributes() {
//     const link = document.querySelector('#link');

//     const atrs = link.attributes;
//     console.log("Список всех атрибутов:")
//     for (let atr of atrs) {
//         console.log(`Значение в атрибуте: ${atr.name} : ${atr.value}`);
//     }
// }