// Домашняя работа 11. Асинхронность и Promise
console.log('Старт! Файл подключён');

// Ваш код — ниже.
function wait(ms) {
    const promise = new Promise((resolve) => {
        setTimeout(() => {
            resolve('Waiting');
        }, ms);
    });

    return promise;
}

function order(shouldFail) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (shouldFail === false) {
                resolve('Заказ готов');
            } else {
                reject(new Error('Нет товара'));
            }
        }, 2000);
    });
}

function double(value) {
    return new Promise((resolve) => {
        resolve(value * 2)
    });
}

const result = document.querySelector('#result');
const loading = document.querySelector('#loading');

function runOrder(shouldFail) {
    loading.textContent = 'Загрузка';
    result.textContent = ''; // new line: removes the old error

    return order(shouldFail)
        .then((message) => {
            result.textContent = message;
        })
        .catch((error) => {
            result.textContent = error.message;
        })
        .finally(() => {
            loading.textContent = 'Готово';
        });
}

document.querySelector('#success').addEventListener('click', () => {
    runOrder(false);
});

document.querySelector('#failure').addEventListener('click', () => {
    runOrder(true);
});

document.querySelector('#retry').addEventListener('click', () => {
    runOrder(false);
});