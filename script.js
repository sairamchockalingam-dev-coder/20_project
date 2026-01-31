// Parent class
class Person {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }

    // Static method
    static species() {
        return "Human";
    }
}

// Child class (inherits from Person)
class Student extends Person {
    constructor(name, age, school) {
        super(name, age); // call parent constructor
        this.school = school;
    }
}

// Function to display class properties
function showInfo() {
    const student = new Student("Alex", 16, "Eckartcollege");

    const output = document.getElementById("output");

    output.innerHTML = `
        <h2>Student Information</h2>
        <p>Name: ${student.name}</p>
        <p>Age: ${student.age}</p>
        <p>School: ${student.school}</p>
        <p>Species (static method): ${Person.species()}</p>
    `;
}