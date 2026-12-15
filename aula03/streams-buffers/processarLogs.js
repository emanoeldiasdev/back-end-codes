import fs from 'fs';
import path from 'path';
import readline from 'readline';

import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function criarPasta() {
    const pastaLog = path.join(__dirname, 'logs');

    await fs.promises.mkdir(pastaLog, { recursive: true });
    
    return pastaLog;
}

function exibirConsumoMemoria(consumo) {
    const memoria = process.memoryUsage();
    const rssMB = (memoria.rss/1024/1024).toFixed(2);
    const heapMB = (memoria.heapUsed/1024/1024).toFixed(2);

    console.log(`${consumo} RSS: ${rssMB} MB | Heap Utilizado: ${heapMB} MB\n`);
}

async function filtrarErros(pastaLog) {
    console.log('[OK] Processando com Streams...\n');

    exibirConsumoMemoria('[START]');

    const streamLeitura = fs.createReadStream(path.join(pastaLog, 'servidor.log'));
    const streamEscrita = fs.createWriteStream(path.join(pastaLog, 'apenas_erros.log'));
    const leitorLinhaaLinha = readline.createInterface({input:streamLeitura, crlfDelay: Infinity});

    let totalErros = 0;

    for await (const linha of leitorLinhaaLinha) {
        if (linha.includes('ERROR')) {
            streamEscrita.write(linha + '\n');
            totalErros++;
        }
    }

    streamEscrita.end();
    exibirConsumoMemoria('[END]');

    console.log('[OK] Processamento concluído\n');
    console.log(`[OK] Quantidade de Erros: ${totalErros}\n`);
}

async function filtrarInfos(pastaLog) {
    console.log('[OK] Processando com Streams...\n');
    
    exibirConsumoMemoria('[START]');

    const streamLeitura = fs.createReadStream(path.join(pastaLog, 'servidor.log'));
    const streamEscrita = fs.createWriteStream(path.join(pastaLog, 'apenas_infos.log'));
    const leitorLinhaaLinha = readline.createInterface({input:streamLeitura, crlfDelay: Infinity});

    let totalInfos = 0;

    for await (const linha of leitorLinhaaLinha) {
        if (linha.includes('INFO')) {
            streamEscrita.write(linha + '\n');
            totalInfos++;
        }
    }

    streamEscrita.end();
    exibirConsumoMemoria('[END]');

    console.log('[OK] Processamento concluído\n');
    console.log(`[OK] Quantidade de Infos: ${totalInfos}\n`);
}

const pastaLog = await criarPasta();

await filtrarErros(pastaLog);
await filtrarInfos(pastaLog);