interface Vehicle {
  make: string;
  model: string;
  year: number;
  startMethod: () => void;
}
class Car implements Vehicle {
  make: string;
  model: string;
  year: number;
  constructor(make: string, model: string, year: number) {
    this.make = make;
    this.model = model;
    this.year = year;
  }
  startMethod(): void {
    console.log(
      `The car ${this.make} ${this.model} made in ${this.year}. The engine started.`
    );
  }
}
const myCar = new Car("kpandji", "Lathaye", 2025);
myCar.startMethod();