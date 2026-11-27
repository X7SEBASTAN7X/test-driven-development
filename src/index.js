export function sayHello(name) {
    try{
        return `Hello ${name.toUpperCase()}`;
    }catch(error){
        console.log(error.message)
        return `Hello ${name}`;
    }
}

// console.log(sayHello("Arda"))

