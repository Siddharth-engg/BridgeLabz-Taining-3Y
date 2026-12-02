
class Animal{
    sound(){
        console.log("Animal makes a sound");
    }
}
const a=new Animal();
a.sound();  




class Cat extends Animal{
    sound(){
        console.log("Cat meows");
    }
}
const c=new Cat();
c.sound();


class Dog extends Animal{
    sound(){
        console.log("Dog barks");
    }
}
const d=new Dog();
d.sound();