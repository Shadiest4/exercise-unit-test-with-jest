// Importar la función sum del archivo app.js
const { sum } = require('./app.js');

// Comienza tu primera prueba
test('adds 14 + 9 to equal 23', () => {
    // Dentro de la prueba llamamos a nuestra función sum con 2 números
    let total = sum(14, 9);

    // Esperamos que la suma de esos 2 números sea 23
    expect(total).toBe(23);
});

test("One euro should be 1.07 dollars", function() {
    // Importo la funcion desde app.js
    const { fromEuroToDollar } = require('./app.js');

    // Hago mi comparación (la prueba)
    expect(fromEuroToDollar(3.5)).toBeCloseTo(3.745); 
});

test("One dollar should be aprox 146.26 yenes", function() {
    // Importo la funcion desde app.js
    const { fromDollarToYen } = require('./app.js');

    // Hago mi comparación (la prueba)
    expect(fromDollarToYen(1)).toBeCloseTo(146.26); 
});

test("One yen should be aprox  pounds", function() {
    // Importo la funcion desde app.js
    const { fromYenToPound } = require('./app.js');

    // Hago mi comparación (la prueba)
    expect(fromYenToPound(1000)).toBeCloseTo(5.559); 
});

test("Five euros should be 5.35 dollars", function() {
    // Importo la funcion desde app.js
    const { fromEuroToDollar } = require('./app.js');

    // Hago mi comparación (la prueba)
    expect(fromEuroToDollar(5)).toBeCloseTo(5.35); 
});

test("Five dollars should be aprox 731.3 yenes", function() {
    // Importo la funcion desde app.js
    const { fromDollarToYen } = require('./app.js');

    // Hago mi comparación (la prueba)
    expect(fromDollarToYen(5)).toBeCloseTo(731.3084112149533); 
});

test("three thousand yens should be aprox 16.677 pounds", function() {
    // Importo la funcion desde app.js
    const { fromYenToPound } = require('./app.js');

    // Hago mi comparación (la prueba)
    expect(fromYenToPound(3000)).toBeCloseTo(16.677); 
});
