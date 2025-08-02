
// Data Structure
const studentsDatabase = ["jordan", "erick", "john", "michel"];

// Algorithm for finding a specific user
const findStudent = (allStudents, studentName) => {
    for (let i = 0; i < allStudents.length; i++) {
        if (allStudents[i] === studentName){
            console.log(`found ${studentName}`);
        }
    }    
};

findStudent(studentsDatabase, "erick");



/*

function declaration ways:

function sayHello() {
    console.log("hello");
};

const sayHelloo = function() {
    console.log("hello");
};


const sayHellooo = () => { // doesnot have its own lexical this
    console.log("hello");
};

const person = {
    name: "zawad",
    normalFunc: function (){
        console.log(this.name); //zawad
    },
    arrowFunc: ()=> {
        console.log(this.name);//undefined
    }
};
person.normalFunc();
person.arrowFunc();

*/