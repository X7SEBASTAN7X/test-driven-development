import { ERROR_MESSAGES } from "./assets/error-msg.js";

export function sayHello(name: unknown): string {
    if (typeof name !== "string") {
        throw new Error(ERROR_MESSAGES.stringErr)
    }
    return `Hello ${name.toUpperCase()}`
}

// console.log(sayHello())

