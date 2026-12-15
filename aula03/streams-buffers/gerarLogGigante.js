import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function criarPasta() {
    const pastaLog = path.join(__dirname, 'logs');

    await fs.promises.mkdir(pastaLog, { recursive: true });

    return pastaLog;
}

const pastaLog = await criarPasta();
const caminhoArquivo = path.join(pastaLog, 'servidor.log');
const streamEscrita = fs.createWriteStream(caminhoArquivo);

console.log('[OK] Gerando arquivo de log simulado...');

for (let i = 0; i <= 100; i++) {
    const tipo = i % 7 === 0 ? 'ERROR' : 'INFO';
    streamEscrita.write(`Linha ${i}: Status 200 - Mensagem simulada ${tipo}\n`);
}

streamEscrita.end(() => {
    console.log('[OK] Arquivo servidor.log gerado em: ', caminhoArquivo);
});