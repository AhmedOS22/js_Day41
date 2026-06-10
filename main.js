/*
  Constructor Function
  - Update Properties
  - Built In Constructors
*/

// class User {
//     constructor(id, userName, salary) {
//         this.i = id;
//         this.u = userName;
//         this.s = salary;
//     }
//     updateName(newName){
//         this.u = newName;
//     }
// }

// let userOne = new User(5,"Ahmed",5000);

// console.log(userOne.u);

// userOne.updateName("osama");

// console.log(userOne.u);

// let strOne = "ahmed";
// let strTwo = new String("ahmed");

// console.log(typeof(strOne));
// console.log(typeof(strTwo));

// console.log(strOne instanceof String);
// console.log(strTwo instanceof String);

// console.log(strOne.constructor === String);
// console.log(strTwo.constructor === String);

/*
  Class
  - Static Properties And Methods
*/

// class User {
//     static count = 0 ;
//     constructor(id, userName, salary) {
//         this.i = id;
//         this.u = userName;
//         this.s = salary;
//         User.count++;
//     }
//     static updateName(newName){
//         this.u = newName;
//     }
//     static sayHello (){
//         return `Hello in Method`;
//     }
//     static countMember (){
//         return `${this.count} Number Of User`
//     }
// }

// let userOne = new User(5,"Ahmed",5000);
// let userTwo = new User(6,"osama",8000);


// // console.log(userOne.count)
// // console.log(User.count)

// // console.log(userOne.sayHello());
// console.log(User.sayHello());

// console.log(User.countMember());


/*
  Class
  - Inheritance
*/

// class User {
//     constructor(id, userName) {
//         this.i = id;
//         this.u = userName;
//     }
//      sayHello (){
//         return `Hello in Method`;
//     }
// }
// class Admin extends User{
//     constructor(id, userName , perm){
//         super(id , userName);
//         this.p = perm;
//     }
// }

// class SuperMan extends Admin{
//     constructor(id , userName , perm , ability){
//         super(id , userName , perm);
//         this.a = ability;
//     }
// }


// let userOne = new User(5,"Ahmed");
// let adminOne = new Admin(7,"osama","A104");
// let superManOne = new SuperMan(5,"sup","d10","strong")

// console.log(userOne)
// console.log(adminOne)

// console.log(adminOne.sayHello())
// console.log(superManOne.i)