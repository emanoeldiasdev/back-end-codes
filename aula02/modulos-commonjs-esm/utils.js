export function formatLog(mensagem) {
  const dataAtual = new Date().toISOString().split("T")[0];
  const horaAtual = new Date().toLocaleTimeString();
  
  return `[${dataAtual} ${horaAtual}] - ${mensagem}\n`;
}

export function contarCaracteres(mensagem) {
  return `${mensagem} (possui ${mensagem.length} caracteres)`;
}
