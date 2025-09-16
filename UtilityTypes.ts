interface User {
    readonly id: number;
    username: string;
    picture?: string;
    age: number;
}

// Partial -> makes all properties optional
type PatchUser = Partial<User>;
const patchUser = (user: PatchUser) => {}
patchUser({ username: 'newUsername'});
patchUser({ username: 'newUsername', picture: 'newPicture'});


// Required -> makes all properties required
type RequireUser = Required<User>;
const requireUser = (user: RequireUser) => {}
// Error: Property 'age' is missing
// requireUser({ id: 1, username: 'newUsername', picture: 'newPicture'});
requireUser({ id: 1, username: 'newUsername', picture: 'newPicture', age: 30});

// Readonly -> makes all properties readonly
type ReadonlyUser = Readonly<User>;
const readonlyUser = (user: ReadonlyUser) => {
    //user.username = 'newUsername';
}
// Error: Cannot assign to 'username' because it is a read-only property.
// username = 'newUsername';
readonlyUser({ id: 1, username: 'newUsername', picture: 'newPicture', age: 30});

// Pick -> picks specific properties from a type
type UserId = Pick<User, 'id'>;
type UserNameAndPicture = Pick<User, 'username' | 'picture'>;

// Omit -> omits specific properties from a type
type UserWithoutId = Omit<User, 'id'>;
type UserWithoutPictureAndAge = Omit<User, 'picture' | 'age'>;

// Record -> creates a type with a set of properties of a given type
type Role = 'admin' | 'user' | 'guest';
type Permission = 'read' | 'write' | 'delete';

type UserPermissions = Record<Role, Permission[]>;

const userPermissions: UserPermissions = {
    admin: ['read', 'write', 'delete'],
    user: ['read', 'write'],
    guest: ['read']
}

// Exclude -> excludes specific types from a union
type Primitive = string | number | boolean | null | undefined;

type NonNullablePrimitive = Exclude<Primitive, null | undefined>;

// Extract -> extracts specific types from a union
type NullablePrimitive = Extract<Primitive, null | undefined>;

// NonNullable -> excludes null and undefined from a type
type NonNullableUser = NonNullable<User | null | undefined>;

// Parameters -> extracts the parameters of a function type as a tuple
const saluteFunction = (name: string, age: number) => {
    return `Hello ${name}, you are ${age} years old.`;
};

type SaluteFunctionParameters = Parameters<typeof saluteFunction>;

const parameters: SaluteFunctionParameters = ['John', 30];
saluteFunction(...parameters);

// ConstructorParameters -> extracts the parameters of a constructor function type as a tuple
class Person {
    constructor(public name: string, public age: number) {}
}

type PersonConstructorParameters = ConstructorParameters<typeof Person>;

// ReturnType -> extracts the return type of a function type
const getCriticalData = (): Promise<string> => {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve('data')
        }, 100)});
    }
type GetCriticalDataReturnType = ReturnType<typeof getCriticalData>;
type AwaitedGetCriticalDataReturnType = Awaited<ReturnType<typeof getCriticalData>>;

// Keyof -> creates a union type of the keys of a type
interface User2 {
    id: number;
    username: string;
    password: string;
    picture: string;
}

type User2Keys = keyof User2;
// type User2Keys = 'id' | 'username' | 'password' | 'picture'

// const key: User2Keys = "name";

// Template literal union type
type PhoneNumber = `+51 (${number}) ${number}-${number}`

const phone: PhoneNumber = "+51 (123) 456-7890";
// const phone2: PhoneNumber = "+51 (123)-456-7890";