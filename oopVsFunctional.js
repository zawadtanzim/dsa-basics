/*

JavaScript: OOP vs Functional Programming

✅ What is OOP (Object-Oriented Programming)?
Focus: Structuring code using objects and classes.
Used for: Designing systems, creating reusable blueprints.
Concepts:
    class and constructor
    this keyword
    Encapsulation, Inheritance, Polymorphism

Example:
class User {
  constructor(name, email) {
    this.name = name;
    this.email = email;
  }

  greet() {
    return `Hi, I’m ${this.name}`;
  }
}

Great for large applications, models, services, and managing stateful objects.


✅ What is Functional Programming (FP)?

Focus: Solving problems with pure functions — input → output.
Used for: Data processing, utilities, algorithms (like DFS, sorting).
Concepts:
No "this"
No side-effects
Functions are reusable and composable

Example:
function greet(user) {
  return `Hi, I’m ${user.name}`;
}

Real-World Use in Jobs
| Role                | What They Do                         | Style Used       |
| ------------------- | ------------------------------------ | ---------------- |
| **Senior Engineer** | Design systems, services, blueprints | Mostly OOP       |
| **Junior Engineer** | Write logic, features, bug fixes     | Mixed (often FP) |
| **Everyone**        | Uses both depending on context       | ✅ Both are used  |

🧩 When to Use What
| Situation                      | Prefer     |
| ------------------------------ | ---------- |
| Building system structure      | OOP        |
| Working with data/algorithms   | Functional |
| Need reusable templates/models | OOP        |
| Need clean and testable logic  | Functional |


Example in Practice:
// OOP-style: Define a blueprint
class Job {
  constructor(title, location) {
    this.title = title;
    this.location = location;
  }

  isRemote() {
    return this.location === "remote";
  }
}

// FP-style: Process a list of jobs
function getRemoteJobs(jobs) {
  return jobs.filter(job => job.isRemote());
}


✅ Summary
OOP = Structure (classes, blueprints)
Functional = Logic (clean, testable)

In real-world jobs: You’ll use both — class-based for structure, functions for logic

*/ 