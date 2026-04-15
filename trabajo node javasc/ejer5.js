const http = require("http");
const calculos = require("./trabajo node javasc/calculos");

const server = http.createServer((req, res) => {
  const suma = calculos.suma(5, 3);
  const resta = calculos.resta(8, 6);
  const multiplicacion = calculos.multiplicacion(3, 11);
  const division = calculos.division(30, 5);

  res.writeHead(200, { "Content-Type": "text/html" });

  res.end(`
    <html>
      <head>
        <title>resultados</title>
      </head>
      <body>
        <table>
          <tr>
            <td>5 + 3</td>
            <td>${suma}</td>
          </tr>
          <tr>
            <td>8 - 6</td>
            <td>${resta}</td>
          </tr>
          <tr>
            <td>3 * 11</td>
            <td>${multiplicacion}</td>
          </tr>
          <tr>
            <td>30 / 5</td>
            <td>${division}</td>
          </tr>
        </table>
      </body>
    </html>
  `);
});

server.listen(3000, () => {
  console.log("Servidor corriendo en http://localhost:3000");
});