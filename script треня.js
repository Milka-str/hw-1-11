const user = {
    name: 'JSON',
    age: 45,
    city:'New York',
    getInfo () {
        return `Пользователь ${user.name}, возраст ${user.age}, проживает в городе ${user.city}`;
   }

}

console.log(user.getInfo()); 