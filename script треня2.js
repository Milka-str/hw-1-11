function getRectangleArea() {
    return `Площадь прямоугольника ${this.name} составляет: ${this.width * this.height}`;
}

function getRectanglePerimeter() {
    return `Периметр прямоугольника ${this.name} составляет: ${2 * (this.width + this.height)}`;
}

const square1 = {
    name: 'square1',
    width: 5,
    height: 2,
    getRectangleArea: getRectangleArea,
    getRectanglePerimeter: getRectanglePerimeter,
};

const square2 = {
    name: 'square2',
    width: 3,
    height: 6,
    getRectangleArea: getRectangleArea,
    getRectanglePerimeter: getRectanglePerimeter,
};

console.log(square1.getRectangleArea());
console.log(square1.getRectanglePerimeter());
console.log(square2.getRectangleArea());
console.log(square2.getRectanglePerimeter());