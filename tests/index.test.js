import { describe, expect, it } from 'vitest';
import { sayHello } from '../src/index.js';


describe('Testing sayHello fn with different values', () =>{
    it("Should return `Hello ARDA` when called with `arda` as an argument", () => {
    const r = sayHello('arda')
    expect(r).toBe("Hello ARDA");
})
    it("Should fail when name is NOT a string", () => {
        expect(()=> sayHello(true)).toThrow("name has to be a String")
    })
});
    