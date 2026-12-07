import { describe, expect, it } from "vitest"
import { createUser } from "../src/users.js"
import { ERROR_MESSAGES } from "../src/assets/error-msg.js";

describe(" User functions", ()=> {
  it("should return a user with the right shape", () => {
    const newUser = createUser({
      avatar: "somepic.jpeg",
      email: "email@example.com",
      name: "userOne",
    });
    expect(newUser).toMatchObject({
      avatar: "somepic.jpeg",
      email: "email@example.com",
      name: "userOne",
    });
  });

  it("should throw an error when email is undefined", () => {
  expect(() =>
    createUser({
      avatar: "somepic.jpeg",
      email: undefined,
      name: "userOne",
    })
  ).toThrow(ERROR_MESSAGES.emailErr);
});

  it("should default avatar to null when it is omitted", () => {
    expect(
      createUser({
        email: "email@example.com",
        name: "userOne",
      })
    ).toEqual({
      avatar: null,
      email: "email@example.com",
      name: "userOne",
    });
  });

  it.each(["invalid-email", "user@example", ""])(
    "should throw an error when email is invalid: %s",
    (email) => {
      expect(() =>
        createUser({
          avatar: null,
          email,
          name: "userOne",
        })
      ).toThrow(ERROR_MESSAGES.emailErr);
    }
  );
  
  // git
      it('should return a user with the right shape', ()=>{
          const newUser = createUser({
    // id: 0,
    name: "Juan",
    email: "juan@example.com",
    // address: {
    //   city: "Ixtapa" ,
    //   country: null
    // },
    // skills: ['carnicero'],
    avatar: "image.jpg"
  })
  expect(newUser).toMatchObject({
          // id: 0,
          name: "Juan",
          email: "juan@example.com",
          // address: {city: "Ixtapa",country: null},
          // skills: ['carnicero'],
          avatar: "image.jpg"})
      })
})

const userOne = {name: 1,lastname: 2}
const userTwo = {...userOne}

userTwo.lastname = 3


console.log(userOne, userTwo)