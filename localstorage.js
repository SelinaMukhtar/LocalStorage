// 1
localStorage.setItem('greeting', 'Привет,мир'); 
const rep = localStorage.getItem('greeting');
console.log(rep); // Output: Привет,мир

// 2
localStorage.removeItem('greeting');
const deleted = localStorage.getItem('greeting');
console.log(deleted); // Output: null

// 3
const data = {
    name: 'Lorelai',
    preferences: {
        theme: 'bright',
        language: 'DE'
    }
};

const dataJSON = JSON.stringify(data);
localStorage.setItem('data', dataJSON);

const storedDataJSON = localStorage.getItem('data');
const parsedData = JSON.parse(storedDataJSON); 
console.log(parsedData.preferences.language); 
console.log(parsedData.name); 


//4

let perInfo = {
    name: 'Julianne',
    age: 15
};

//saving object
localStorage.setItem('perInfo', JSON.stringify(perInfo));

//parsing object
const givenData = localStorage.getItem('perInfo')

let user = JSON.parse(givenData);

// Adding

user.country = "USA";

//Saving updated object again

localStorage.setItem('perInfo', JSON.stringify(user));

console.log('Обновленный объект user:', user);



//5

// Step 1: To check if user data even exists in LocalStorage

let storedData = localStorage.getItem('perInfo');

if(storedData) {
    let a = JSON.parse(storedData);
    console.log('User already exists', a);

    //Modify object
    a.country = "USA";

localStorage.setItem('perInfo', JSON.stringify(a));
console.log('Everything is alright!!!', a);
} else {
    let newInfo = {
        name: 'Crank',
        age: 45
    }

    localStorage.setItem('perInfo', JSON.stringify(newInfo))
    console.log('New user created and saved:', newInfo);
}


//6

localStorage.clear();


let check = localStorage.getItem('perInfo');

if(check) {
    let parsed = JSON.parse(check);
    console.log( ' Data is still Alive! ');
} else {
    console.log("✅Data is deleted successfully!")
}


//7


let toDo = [
    {title: 'Убрать комнату', completed: true},
    {title: 'Вынести мусор', completed: true},
    {title: 'Пойти в зал', completed: false}

];

localStorage.setItem('toDo', JSON.stringify(toDo));

let result = JSON.parse(localStorage.getItem('toDo'));

console.log(result)


//8

//1 Получаем массив задач из LocalStorage

let newToDo = JSON.parse(localStorage.getItem('toDo'));

//2 Изменяем статус задачи 

if(toDo && toDo.length > 0) {
    toDo[0].done = false;
}

//3 Сохраняем данные

localStorage.setItem('toDo', JSON.stringify(toDo));

//4 Проверяем

let finalResult = localStorage.getItem('toDo');

console.log(finalResult);


























