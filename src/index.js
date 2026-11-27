export function sayHello(name) {
    if (typeof name !== "string") {
        throw new Error('name has to be a String')
    }
    return `Hello ${name.toUpperCase()}`
}

// console.log(sayHello("Arda"))

