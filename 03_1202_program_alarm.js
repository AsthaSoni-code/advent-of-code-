const machine = {
  program: [
    1, 12, 2, 3, 1, 1, 2, 3, 1, 3, 4, 3, 1, 5, 0, 3, 2, 13, 1, 19, 1, 6, 19, 23,
    2, 23, 6, 27, 1, 5, 27, 31, 1, 10, 31, 35, 2, 6, 35, 39, 1, 39, 13, 43, 1,
    43, 9, 47, 2, 47, 10, 51, 1, 5, 51, 55, 1, 55, 10, 59, 2, 59, 6, 63, 2, 6,
    63, 67, 1, 5, 67, 71, 2, 9, 71, 75, 1, 75, 6, 79, 1, 6, 79, 83, 2, 83, 9,
    87, 2, 87, 13, 91, 1, 10, 91, 95, 1, 95, 13, 99, 2, 13, 99, 103, 1, 103, 10,
    107, 2, 107, 10, 111, 1, 111, 9, 115, 1, 115, 2, 119, 1, 9, 119, 0, 99, 2,
    0, 14, 0,
  ],
  ip: 0,
};

const add = (machine) => {
  const [firstParameter, secondParameter, thirdParameter] =
    machine.program.slice(machine.ip + 1, machine.ip + 5);

  machine.program[thirdParameter] =
    machine.program[firstParameter] + machine.program[secondParameter];
  machine.ip += 4;
  return machine;
};

const multiplicaton = (machine) => {
  const [firstParameter, secondParameter, thirdParameter] =
    machine.program.slice(machine.ip + 1, machine.ip + 5);

  machine.program[thirdParameter] =
    machine.program[firstParameter] * machine.program[secondParameter];
  machine.ip += 4;
  return machine;
};

const interpret = (machine) => {
  while (machine.program[machine.ip] !== 99) {
    switch (machine.program[machine.ip]) {
      case 1:
        machine = add(machine);
        break;

      case 2:
        machine = multiplicaton(machine);
        break;

      default:
        machine = machine;
    }
  }
  return machine.program;
};

console.log(interpret(machine));
