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

