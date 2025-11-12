
/*
class FSD {
    constructor(courseName, courseDuration, courseFee) {
        this.courseName = courseName;
        this.courseDuration = courseDuration;
        this.courseFee = courseFee;
    }
    display() {
        return `the course name is ${this.courseName} and it will be ${this.courseDuration} fee is ${this.courseFee} rupees  only`
    }

}
var f1 = new FSD("MEARN", "3 months", "4000");
var f2 = new FSD("Java FSD", "4 months", "3000");
console.log(f1.display())    */





/*   Inheritence
class person{
    display(){
        console.log("display in person called")
    }
    greet(){
        console.log("Good Morning from parent")
    }
}
class student extends person{
    greet(){
        super.greet();
        console.log("Good Morning from child")
    }
}
var c1=new student();
c1.greet();
c1.display();     
*/





/*
class person{
    constructor(studentName){
        this.studentName=studentName;

    }
    displayName(){
        return this.studentName;
    }
}
class student extends person{
    constructor(studentName,studentClass){
        super(studentName);
        this.studentClass=studentClass;
    }
    displayDetails(){
        return super.displayName()+ " is studying" + this.studentClass;
    }
}
var c1=new student("Pooji","BTech");
console.log(c1.displayDetails())   */






/*   33rd program  

const employees = [
{ name: 'Alice', salary: 80000 },
{ name: 'Bob', salary: 60000 },
{ name: 'Charlie', salary: 40000 },
];
var empNames=employees.filter((e)=>e.salary>50000).
      sort((a,b)=>a.sal-b.sal).
      map((e)=>e.name)
      console.log(empNames)    */






/*    35th program

const obj = { a: 1, b: 2, c: 3, d: 4 };
const keys = ['b', 'c'];
var result={}
for(let key of keys){
    if(key in obj){
        result[key]=obj[key];
    }
}
console.log(result);    */





  let a = 24, b = 36;

while(b) {
  [a, b] = [b, a % b];
}

console.log("GCD:", a);
        