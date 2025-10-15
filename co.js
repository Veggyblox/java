class Person {
  static species = 'Homo sapiens';

  constructor(name, age) {
    this.name = name;
    this.age = age;
  }

  // instance method to display instance properties
  getInfo() {
    return `Name: ${this.name}, Age: ${this.age}`;
  }

  // static method to display class-level info
  static describeClass() {
    return `Class: Person, species: ${this.species}`;
  }
}

class Employee extends Person {
  static roleType = 'Employee';

  constructor(name, age, position, salary) {
    super(name, age);
    this.position = position;
    this.salary = salary;
  }

  // instance method that uses parent instance method
  getDetails() {
    return `${this.getInfo()}, Position: ${this.position}, Salary: ${this.salary}`;
  }

  // static method that calls the parent static method via super
  static describeClass() {
    return `${super.describeClass()}, Subclass roleType: ${this.roleType}`;
  }
}

// Demonstration
const p = new Person('Alice', 30);
console.log(Person.describeClass());   // Class: Person, species: Homo sapiens
console.log(p.getInfo());              // Name: Alice, Age: 30

const e = new Employee('Bob', 28, 'Developer', 90000);
console.log(Employee.describeClass()); // Class: Person, species: Homo sapiens, Subclass roleType: Employee
console.log(e.getDetails());           // Name: Bob, Age: 28, Position: Developer, Salary: 90000
console.log(e.getInfo());              // Name: Bob, Age: 28 (inherited instance method)
