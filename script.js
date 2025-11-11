// --- Parámetros del Modelo ---
const N_PUNTOS = 150;     // Número de observaciones
const BETA_0 = 10;        // Intercepto verdadero
const BETA_1 = 2.5;       // Pendiente verdadera
const X_MAX = 50;         // Valor máximo de X
const DESV_EST_HOMO = 25; // Desviación estándar constante (Homocedasticidad)
const FACTOR_HETERO = 1.2;  // Factor de incremento del error (Heterocedasticidad)

// --- Elementos del DOM ---
const btnHomo = document.getElementById("btn-homo");
const btnHetero = document.getElementById("btn-hetero");
const divGrafico = document.getElementById("grafico");
const txtExplicacion = document.getElementById("explicacion");

// --- Función Auxiliar para generar un error aleatorio (Normal Estándar) ---
// Usa la transformación de Box-Muller
function randn_bm() {
  let u = 0,
    v = 0;
  while (u === 0) u = Math.random(); //Excluyendo 0
  while (v === 0) v = Math.random();
  return Math.sqrt(-2.0 * Math.log(u)) * Math.cos(2.0 * Math.PI * v);
}

// --- Función para Generar Datos ---
function generarDatos(esHeteroscedastico) {
  let x_vals = [];
  let y_vals = [];
  let errores = [];
  
  // El modelo verdadero (la línea)
  let x_linea = [0, X_MAX];
  let y_linea = [BETA_0, BETA_0 + BETA_1 * X_MAX];

  for (let i = 0; i < N_PUNTOS; i++) {
    let x_i = Math.random() * X_MAX;
    let error;

    if (esHeteroscedastico) {
      // HETEROSCEDASTICIDAD: El error depende de X
      // La desviación estándar del error aumenta a medida que X aumenta
      let desv_est_i = (x_i * FACTOR_HETERO) + 5; // +5 para que no sea 0 en x=0
      error = randn_bm() * desv_est_i;
    } else {
      // HOMOCEDASTICIDAD: El error es constante
      error = randn_bm() * DESV_EST_HOMO;
    }

    let y_i = BETA_0 + BETA_1 * x_i + error;

    x_vals.push(x_i);
    y_vals.push(y_i);
    errores.push(error);
  }

  // Devolvemos los datos listos para Plotly
  return {
    // Trazado 1: Los puntos de datos
    datos: {
      x: x_vals,
      y: y_vals,
      mode: "markers",
      type: "scatter",
      name: "Observaciones (Y)",
      marker: { color: "rgba(0, 90, 156, 0.7)", size: 6 },
    },
    // Trazado 2: La línea de regresión "verdadera"
    linea: {
      x: x_linea,
      y: y_linea,
      mode: "lines",
      type: "scatter",
      name: "Línea de Regresión Verdadera",
      line: { color: "red", width: 3 },
    },
  };
}

// --- Función para Dibujar el Gráfico ---
function dibujarGrafico(datos, linea) {
  const layout = {
    title: "Gráfico de Dispersión Y vs. X",
    xaxis: { title: "Variable Independiente (X)" },
    yaxis: { title: "Variable Dependiente (Y)" },
    showlegend: true,
    legend: { x: 0.01, y: 0.98 },
    hovermode: "closest"
  };

  Plotly.newPlot(divGrafico, [datos, linea], layout);
}

// --- Event Listeners para los Botones ---
btnHomo.addEventListener("click", () => {
  const data = generarDatos(false);
  dibujarGrafico(data.datos, data.linea);
  txtExplicacion.innerHTML =
    "<b>Homocedasticidad:</b> Observa cómo los puntos se distribuyen de manera uniforme alrededor de la línea. La dispersión vertical (el error) es <b>constante</b> a lo largo de X.";
});

btnHetero.addEventListener("click", () => {
  const data = generarDatos(true);
  dibujarGrafico(data.datos, data.linea);
  txtExplicacion.innerHTML =
    "<b>Heteroscedasticidad:</b> ¡Observa el patrón de cono! A medida que X aumenta, la dispersión de los puntos también aumenta. El error es <b>variable</b> y depende de X.";
});

// --- Dibujar el gráfico inicial (Homocedástico) al cargar la página ---
const dataInicial = generarDatos(false);
dibujarGrafico(dataInicial.datos, dataInicial.linea);