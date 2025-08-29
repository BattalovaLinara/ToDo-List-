const form = document.querySelector('#addForm');
const toDoInput = document.querySelector('#newItemText');
const toDoList = document.querySelector('#items');

//ДОБАВЛЯЕМ ЗАДАЧУ В СПИСОК
form.addEventListener('submit', addItem);

function addItem(e) {
    e.preventDefault();

    //ДОБАВЛЯЕМ НОВУЮ ЗАДАЧУ
    const taskText = toDoInput.value;
    const newTask = document.createElement('li');
    newTask.classList.add('list-group-item');    
    newTask.innerText = taskText;
    toDoList.insertAdjacentElement('afterbegin', newTask); 
    
    //ДОБАВЛЯЕМ КНОПКУ УДАЛИТЬ
    const deleteBtn = document.createElement('button');
    deleteBtn.innerText = 'Удалить';
    deleteBtn.className = 'btn btn-light btn-sm float-right';  
    deleteBtn.dataset.action = 'delete';
    newTask.append(deleteBtn); 
    
}   

//УДАЛЯЕМ ЗАДАЧУ
toDoList.addEventListener('click', removeItem);

function removeItem(e) {
    
    if (e.target.hasAttribute('data-action') && 
        e.target.getAttribute('data-action') == 'delete') {
            if (confirm('Удалить задачу?')) {
               e.target.parentNode.remove(); //e.target.closest('li').remove(); или так
            }
    }

}

//ПОИСК ПО СПИСКУ ЗАДАЧ
const filter = document.querySelector('#filter');

//ФИЛЬТРАЦИЯ СПИСКА ДЕЛ-ПРОСЛУШКА ВВОДА
filter.addEventListener('keyup', filterItems);

function filterItems(e) {
    //ПОЛУЧАЕМ ФРАЗУ ДЛЯ ПОИСКА 
    let searchedText = e.target.value.toLowerCase(); //приводит все в нижний регистр

    //ПОЛУЧАЕМ СПИСОК ВСЕХ ЗАДАЧ (получаем псевдомассив со всеми li)
    const items = toDoList.querySelectorAll('li');

    //ПЕРЕБИРАЕМ ЦИКЛОМ ВСЕ НАЙДЕННЫЕ ЭЛЕМЕНТЫ 
    items.forEach(function(item) {
        //ПОЛУЧАЕМ ТЕКС ИЗ КАЖДОЙ li
        const itemText = item.firstChild.textContent.toLocaleLowerCase(); 

        //ПРОВЕРЯЕМ ВХОЖДЕНИЕ ИСКОМОЙ СТРОКИ В ТЕКСТ ЗАДАЧИ (если нашел возвращает индекс, если не нашел тo возвращает -1)
        if ( itemText.indexOf(searchedText) != -1 ) {
            // если совпадение есть, то элемент с задачей отображается
            item.style.display = 'block';
        } else {
            //если совпадения нет, то элемент с задачей скрывается
            item.style.display = 'none';
        }
        console.log(itemText);
    })
    
}



