const ciudades = [
  { nombre: "Managua",      lat: 12.13,  lon: -86.28 },
  { nombre: "Ciudad México",lat: 19.43,  lon: -99.13 },
  { nombre: "Bogotá",       lat: 4.71,   lon: -74.07 },
  { nombre: "Buenos Aires", lat: -34.61, lon: -58.37 },
  { nombre: "São Paulo",    lat: -23.55, lon: -46.63 },
  { nombre: "New York",     lat: 40.71,  lon: -74.01 },
];

const codigos = {
  0:"Despejado",1:"Mayormente despejado",2:"Parcialmente nublado",3:"Nublado",
  45:"Niebla",48:"Niebla con escarcha",51:"Llovizna leve",53:"Llovizna moderada",
  55:"Llovizna intensa",61:"Lluvia leve",63:"Lluvia moderada",65:"Lluvia fuerte",
  71:"Nieve leve",73:"Nieve moderada",75:"Nieve fuerte",80:"Chubascos leves",
  81:"Chubascos moderados",82:"Chubascos fuertes",95:"Tormenta",96:"Tormenta con granizo",
};
const iconos = {
  0:"☀️",1:"🌤️",2:"⛅",3:"☁️",45:"🌫️",48:"🌫️",
  51:"🌦️",53:"🌦️",55:"🌧️",61:"🌧️",63:"🌧️",65:"🌧️",
  71:"🌨️",73:"🌨️",75:"🌨️",80:"🌦️",81:"🌧️",82:"⛈️",95:"⛈️",96:"⛈️",
};

async function cargarClima() {
  const grid = document.getElementById("ciudades-america");
  grid.innerHTML = "";
  for (const c of ciudades) {
    try {
      const url = `https://api.open-meteo.com/v1/forecast?latitude=${c.lat}&longitude=${c.lon}&current_weather=true&hourly=precipitation_probability&timezone=auto`;
      const res = await fetch(url);
      const data = await res.json();
      const cw = data.current_weather;
      const prob = data.hourly.precipitation_probability[0] ?? 0;
      const icono = iconos[cw.weathercode] ?? "🌡️";
      const desc  = codigos[cw.weathercode] ?? "Sin datos";
      
      const card = document.createElement("div");
      card.className = "ciudad-card";
      card.innerHTML = `
        <h4>${c.nombre}</h4>
        <div class="clima-dato">${icono} ${Math.round(cw.temperature)}°C</div>
        <div class="clima-desc">${desc}</div>
        <div style="font-size:0.78rem;color:#888;margin-top:4px;">💧 Prob. lluvia: ${prob}%</div>
        <div class="lluvia-barra-wrap"><div class="lluvia-barra" style="width:${prob}%"></div></div>
      `;
      grid.appendChild(card);
    } catch(e) {
      const card = document.createElement("div");
      card.className = "ciudad-card";
      card.innerHTML = `<h4>${c.nombre}</h4><div class="clima-desc">No disponible</div>`;
      grid.appendChild(card);
    }
  }
}
cargarClima();