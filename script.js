const btn = document.getElementById("btnMensagem");
const mensagem = document.getElementById("mensagem");

const dicas = [
  "💧 Feche registros e torneiras após o uso.",
  "🌱 Irrigue em horários de menor evaporação.",
  "☔ Aproveite água da chuva sempre que possível.",
  "🚜 Faça manutenção periódica nos equipamentos.",
  "🌍 Economizar água hoje garante alimento amanhã.",
  "💦 Não demore no banho quando puder"
];

btn.addEventListener("click", () => {
  const aleatoria = dicas[Math.floor(Math.random() * dicas.length)];
  mensagem.textContent = aleatoria;
});