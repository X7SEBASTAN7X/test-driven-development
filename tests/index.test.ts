import { describe, expect, it } from 'vitest';
import { sayHello } from '../src/index.js';
import { ERROR_MESSAGES } from "../src/assets/error-msg.js"



describe('Testing sayHello fn with different values', () =>{
    it("Should return `Hello ARDA` when called with `arda` as an argument", () => {
    const r = sayHello('arda')
    expect(r).toBe("Hello ARDA");
})
    it("Should fail when name is NOT a string", () => {
        expect(()=> sayHello(true)).toThrow( ERROR_MESSAGES.stringErr)
    })
    it.each([
        [12, 'a number'],
        [true, 'boolean'],
        [null, "null was passed"]
    ])(`throws error when %s is passed`, (input: unknown, _description: string) => {
        expect(()=> sayHello(input)).toThrow( ERROR_MESSAGES.stringErr);
    }) 
});
    