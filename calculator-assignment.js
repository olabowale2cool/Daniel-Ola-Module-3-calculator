const readline = require('readline');
const rl = readline.createInterface({
    input: process.stdin,
     output: process.stdout,
})

rl.question('What is your first number: ', (num1) => {
  rl.question('What is your operation (+, -, *, /): ', (op) => {
    rl.question('What is your second number: ', (num2) => {
      const n1 = parseFloat(num1);
      const n2 = parseFloat(num2);
      let result;

      switch (op) {
        case '+':
          result = n1 + n2;
          break;
        case '-':
          result = n1 - n2;
          break;
        case '*':
          result = n1 * n2;
          break;
        case '/':
          result = n1 / n2;
          break;
        default:
          console.log('Invalid operation');
          rl.close();
          return;
      }

      console.log(`Result: ${result}`);
      rl.close();
    });
  });
});