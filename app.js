
const schedule = require('node-schedule');

let contador = 0;

console.log("Aplicacion iniciada por Beñat");

const tarea = schedule.scheduleJob('*/15 * * * * *', () => {

    contador++;

    console.log(`Tarea ejecutada: ${contador}`);

    if (contador === 5) {
        console.log("Tarea finalizada por Beñat");
        tarea.cancel(); 
    }

});