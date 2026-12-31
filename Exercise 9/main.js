let car = {
    Make: "BMW",
    Model: 539,
    Year: 1995
};
console.log("Before Adding Method");
console.log(car);
console.log(car.Make);
console.log(car.Model);
console.log(car.Year);


console.log("After Adding Method");
car.Start = "The car has Started";

console.log(car);
console.log(car.Make);
console.log(car.Model);
console.log(car.Year);
console.log(car.Start);