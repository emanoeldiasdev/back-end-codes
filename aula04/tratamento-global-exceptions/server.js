import express from 'express';

const app = express();
app.use(express.json());

['uncaughtException', 'unhandleRejectio'].forEach((evento) => {
    process.on(evento, (erro) => {
        console.error(`[ERRO CRÍTICO - ${evento}]:`, erro?.message || erro);
        process.exit(1);
    });
});

app.get('/', (req, res) => res.json({ success: true, message: '[OI] Seja bem-vindo ao server!' }));

app.get('/sucesso', (req, res) => res.json({ success: true, message: '[OK] Operação Realizada com Sucesso.' }));

app.get('/erro-sincrono', () => {
    throw new Error('[ERRO] Algo deu errado de propósito.');
});

app.get('/erro-assincrono', async () => {
    await Promise.reject(new Error('[ERRO] Ao consultar banco de dados externo.'));
})

app.use((req, res) => {
    res.status(404).json({ success: false, message: `A rota ${req.originalUrl} não existe.`});
});

app.use((err, req, res, next) => {
    console.error(`[ERRO NA ROTA]: ${err.stack}`);

    res.status(err.status || 500).json({
        success: false,
        message: 'Erro interno no servidor',
        error: err.message
    });
});

app.listen(3000, () => console.log(`[SERVER] Servidor rodando na porta 3000\n`));