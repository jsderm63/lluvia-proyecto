const ciudades = [
  { nombre: "Sídney",      lat: -33.87, lon: 151.21 },
  { nombre: "Melbourne",   lat: -37.81, lon: 144.96 },
  { nombre: "Auckland",    lat: -36.86, lon: 174.76 },
  { nombre: "Brisbane",    lat: -27.47, lon: 153.02 },
  { nombre: "Port Moresby",lat: -9.44,  lon: 147.18 },
  { nombre: "Suva",        lat: -18.14, lon: 178.44 },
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
  const grid = document.getElementById("ciudades-oceania");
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