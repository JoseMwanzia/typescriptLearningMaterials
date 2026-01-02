// Obligatory Types
let myName: string = 'Bob'
const myName2 = 'Bob' // Literal Type - string

let isStdent: boolean = true
let ages= [100, 101, 'hello'] // Typing Arrays



// Defining Custom Types

type Address = {
    street: string
    city: string
    country: string

}
type Person = {
    name: string
    age: number
    isStudent: boolean
    address?: Address // nested Object Types, Optional Properties
} 

let person1: Person = {
    name: "Joe",
    age: 42,
    isStudent: true,
}

let person2: Person = {
    name: "Jill",
    age: 66,
    isStudent: false,
    address: {
        street: 'Kingara',
        city: 'Nairobi',
        country: 'Namibia'
    }    
}
let people: Person[] = [
    {
        name: "Joe",
        age: 42,
        isStudent: true,
    },
    {
        name: "Jill",
        age: 66,
        isStudent: false,
        address: {
            street: 'Kingara',
            city: 'Nairobi',
            country: 'Namibia'
        }   
    },
]


function displayInfo(person: Person) {
    console.log(`${person.name} lives at ${person.address?.street}`) // the '?' is called Optional chaining
    // NOTE: Oprtional Chaining or Optional Properties is not very good for ypur code, this flexibility reduces type-safety
}

displayInfo(person1)

// UNIONS

type Privilages = 'guest' | 'member' | 'admin'

let aPerson: Privilages = 'admin'

// UTILITY TYPES    

interface User2 {
    name: string
    email: string
    phone: string
}

const updateUserDetails = (user: User2, newDetails: Partial<User2>) => ({
    ...user,
    ...newDetails
})

// const user = {name: 'Ada', email: 'ada@lovelace.com', phone: '12334545'}
// console.log(updateUserDetails(user, { email: 'ada@gmail.com'}))

type UserWithAddress = {
  name: string;
  email: string;
  phone: string;
  address: {
    street: string;
    city: string;
    state: string;
    zip: string;
  };
};

const addressableUser: Partial<UserWithAddress> = {
  // ERROR: Missing the following properties: city, state, zip
};

