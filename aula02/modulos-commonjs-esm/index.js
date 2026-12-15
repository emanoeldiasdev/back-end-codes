import fs from 'fs/promises';
import path from 'path';

import { fileURLToPath } from 'url';
import { contarCaracteres, formatLog } from './utils.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function salvarLogSystem(mensagemLog) {
    try {
        const pastaLog = path.join(__dirname, 'logs');
        const arquivoLog = path.join(pastaLog, 'system.log');

        await fs.mkdir(pastaLog, { recursive: true });

        const mensagemComContagem = contarCaracteres(mensagemLog);
        const registroLog = formatLog(mensagemComContagem);

        await fs.appendFile(arquivoLog, registroLog, 'utf-8');

        console.log('Log registrado com sucesso!');
    } catch (erro) {
        console.error('Erro ao registrar log:', erro);
    }
}

await salvarLogSystem('Inicialização do servidor concluída!\n');
await salvarLogSystem('Conexão com o bando de dados estabelecida!\n');