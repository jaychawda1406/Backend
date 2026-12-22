/*
    @inference
    value ke basis pe variable ka type define hoga
 */
//  let a = 5; // a is a number
//  let b = "Jay"; // b is a string


/*
@Annotation
Jab khud se batao toh annotation
 */
// let a: number;//mai variable in value abhi toh initialize nahi kar rha hu but age jake hosakta hai karu!
// a = 34;

// let product = {
//     name: "String",
//     description: "Sample Description",
//     price: 100
// }

// product.name.toLowerCase(); // toLowerCase() is a method of String
// product.description.toUpperCase(); 

/* Arrays */
// let name = ["Jay", "Shree", "Raj"];
// let items: Array<string | number> = [1, "two", "three", 4, "five"]; Multiple items of different datatypes
// items.push(45)
// items.push("six")

/* Tuples - Fixed length ka array hai */
// let location: [number, number] = [1, 2]
// let user: [string, number] = ["Jay", 23]

/**
 * Empty array
 */
// let b: readonly string[] = ["apple", "orange", "banana"]; Readonly hai toh koi write(updation)function nahi hoga perform
// let embedding: number[]


/**
 * Object types
 */

// let user: {
//     name?: string,
//     email: string,
//     age?: number
// };

// user = {
//     name: "Alice",
//     email: "alice@example.com",
//     age: 30,
// }

// if (user.email)
// console.log(user.email.toUpperCase())

// if (user.age)
//     console.log(user.age + 25)

/**
 * Type aliases
 */

// type User = {
//     readonly _id: string,
//     name: string,
//     email: string,
//     age: number
// }

// let user: User
// user = {
//     _id: "123",
//     name: "Alice",
//     email: "alice@example.com",
//     age: 30,
// }

// type Product = {
//     readonly _id: string,
//     name: string,
//     description: string,
//     price: number
// }
// let product: Product

// product = {
//     _id: "456",
//     name: "Laptop",
//     description: "A high-performance laptop",
//     price: 1200
// }

/**
 * functions
 */

// type SUM = (a: number, b: number) => number

// const sum: SUM = (a, b) => { return a + b }
// // sum(4, "45") //Error: Argument of type "45" is String

// function sum(a: number, b: number): number { // Different way to declare and write a function
//     return a + b
// }

// type User = {
//     _id: string,
//     name: string,
//     email: string,
// }


// function greet(user: User): never {
//     // console.log(`Hello, ${user.name}!`)
//     throw new Error(`Hello, ${user.name}!`)
// }


// greet({
//     _id: "123",
//     name: "Alice",
//     email: "alice@example.com"
// })

/**
 * function optional parameters
 */

// function greetUser(name: string, age?: number): void {
//     console.log(`Hello, ${name}!`)
//     if (age !== undefined) {
//         if (age > 18) {
//             console.log(`You are an adult.`)
//         } else {
//             console.log(`You are not an adult.`)
//         }
//     }
// }

// greetUser("Alice", 23);

// /**
//  * function default parameters
//  */
// function greetUserWithDefault(name: string, age = 18): void {
//     console.log(`Hello, ${name}!, your age is ${age}`)
// }

// greetUserWithDefault("Alice", 20);


/**
 * function rest parameters
 */

// function sumAll(...numbers: number[]): number {
//     return numbers.reduce((acc, curr) => acc + curr, 0)
// }
// console.log(sumAll(2, 4))


/**
 * Union types
 */
// type Passcode = string | number

// function logPasscode(passcode: Passcode) {
//     if (typeof passcode == "string")
//         console.log(passcode.toUpperCase())
//     else
//         console.log(passcode)
// }
// logPasscode("1234")


/**
 * Union of literal types
 */
// type HttpMethod = "GET" | "POST" | "PUT" | "DELETE" | 23

// let method: HttpMethod

// method = 'GET'
// method = "POST"
// method = "PUT"
// method = "DELETE"


// type User = {
//     readonly _id: string,
//     name: string,
//     email: string,
//     age: number
// }

// type FetchData =
//     { status: 200, user: User } |
//     { status: 401, error: string }


// function getUserData(): FetchData {
//     return {
//         status: 401,
//         error: "Unauthorized"
//     }
// }

/**
 * Narrowing
 */

// type Admin = {
//     name: string,
//     deleteAll: () => void
// }

// type TeamLead = {
//     name: string,
//     manageTeam: () => void
// }

// type RegularUser = {
//     name: string,
// }

// function performAction(user: Admin | TeamLead | RegularUser): void {
//     if ("deleteAll" in user) {
//         user.deleteAll()
//     } else if ("manageTeam" in user) {
//         user.manageTeam()
//     }else {
//         console.log(`Hello, ${user.name}!`)
//     }
// }

/* Classes */

// class Admin {
//     name: string
//     deleteAll(): void {
//         console.log(`${this.name} deleted all.`)
//     }

//     constructor(name: string) {
//         this.name = name
//     }
// }

// class Manager {
//     name: string
//     manageTeam(): void {
//         console.log(`${this.name} is managing the team.`)
//     }

//     constructor(name: string) {
//         this.name = name
//     }
// }

// class Employee {
//     name: string

//     constructor(name: string) {
//         this.name = name
//     }
// }

// function greetUser(user: Admin | Manager | Employee): void {

//     if(user instanceof Admin){
//         console.log(`Hello, Admin!`)
//     }

//     if(user instanceof Manager){
//         console.log(`Hello, Manager!`)
//     }

//     if(user instanceof Employee){
//         console.log(`Hello, Employee!`)
//     }
// }

// const user = new Manager("Alice")
// greetUser(user)

/* Optional chaining(?) and Nullish coalescing(??) */

// type User = {
//     readonly _id: string,
//     name: string,
//     email: string,
//     age: number,
//     address?: {
//         state: string
//     }
// }


// function greet(user?: User) {
//     console.log(user?.age ?? "hello")
// }

// greet({
//     _id: "1",
//     name: "Alice",
//     email: "alice@example.com",
//     age: 0
// })