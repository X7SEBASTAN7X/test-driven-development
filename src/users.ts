import { ERROR_MESSAGES } from "./assets/error-msg.js";

export type User = {
  // id: number;
  name: string;
  email: string;
  // address: {
  //   city: string | null;
  //   country: string | null;
  // };
  // skills: string[];
  avatar: string | null;
}

type CreateUserInput = {
    // id: number;
  name: string;
  email: string;
  // address: {
  //   city: string | null;
  //   country: string | null;
  // };
  // skills: string[];
  avatar: string | null;
}


type userRole = 'admin' | 'user' | 'guest'

export function createUser(input: any): User {
  if(typeof(input.email)==='string'){
  if(checkEmail(input.email)){
  const newUser = {
    // id: input.id,
    name: input.name,
    email: input.email,
    // address: {
    //   city: input.address?.city ?? null,
    //   country: input.address?.country ?? null,
    // },
    // skills: [...(input.skills ?? [])],
    avatar: input.avatar ?? null,
  };
      return newUser
}else{
    throw ERROR_MESSAGES.emailErr
  }}else{
    throw ERROR_MESSAGES.emailErr
  }
}
const checkEmail = (inputEmail: string): boolean => {
  return inputEmail.includes("@",1) && inputEmail.includes('.',3) && inputEmail.length > 5
}


// export function findUserByEmail(users: User[], email: string): User | null {
//   return users.find((u) => u.email === email) ?? null;
// }

// export function formatUser(user: User): Pick<User, "id" | "name" | "email"> {
//   return { id: user.id, name: user.name, email: user.email };
// }

// export function addSkill(user: User, skill: string): User {
//   return { ...user, skills: [...user.skills, skill] };
// }

// export function filterUsersByCountry(users: User[], country: string): User[] {
//   return users.filter((u) => u.address?.country === country);
// }
