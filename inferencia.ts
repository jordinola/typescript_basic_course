// inferencia
const a = 1;
const b = 2;
const c = a + b;

let text = 'hi!';

text.toLocaleLowerCase();

// Errors caused due to inference
 // text = 2;
 // text.property;


// any
// indicates a variable that can by ANY value type
// that overrides inference and cancel access to properties and methods

let obj: any = { x: 0 };
obj.foo();
obj();
obj.bar = 100;
obj = 'hello';
const n: number = obj;


// functions
const salute = (name: string) => {
    console.log(`hi ${name.toUpperCase()}!`);
};

salute('james');
// Error
// salute(2);

const salute2 = ({name, age}: {name: string, age: number}): number => {
    console.log(`hi ${name}! You are ${age} years old.`);
    return age;
}

salute2({ name: 'james', age: 30 });


const sayHiFromFn = (fn: (name: string) => void) => {
    return fn('Miguel');
}

const sayHi = () =>  console.log(`Hi ${name}`);

sayHiFromFn(sayHi);

//never
const throwErrors = (message: string): never => {
    throw new Error(message);
}

