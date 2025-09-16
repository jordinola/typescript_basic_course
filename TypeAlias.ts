
// Template union type
type HeroId = `${string}-${string}-${string}-${string}-${string}`;

// Type Alias
type Hero = {
    readonly id?: HeroId;
    name: string;
    age: number;
    isActive?: boolean; // optional property
}

let hero: Hero = {
    name: 'thor',
    age: 1500
}

const createHero = (hero: Hero): Hero => {
    const { name, age } = hero;
    
    return {id: crypto.randomUUID(), name, age , isActive: true};
}

const thor = createHero({ name: 'thor', age: 1500 });

// thor.id = 44234; // Error: id is readonly