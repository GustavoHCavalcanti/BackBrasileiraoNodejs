import tabela2026 from './tabela.js';
import express from 'express';
import modeloTime from './validacao.js';
import modeloAtualizacao from './validacao.js';

function servidorRodando() {
    console.log("Servidor rodando com sucesso");
};

const app = express();

app.use(express.json());

app.get('/', (req, res) => {
    res.send(tabela2026);
});

app.get('/:sigla', (req, res) => {
    const siglaInformada = req.params.sigla.toUpperCase();
    const time = tabela2026.find((infoTime) => infoTime.sigla === siglaInformada);
    if (!time) {
        res.status(404).send(`Não existe na série A do brasileirão um time com a sigla: ${siglaInformada}`);
        return;
    };
    res.status(200).send(time);
});

app.listen(3000, servidorRodando());

app.put('/:sigla', (req, res) => {
    const siglaInformada = req.params.sigla.toUpperCase();
    const timeSelecionado = tabela2026.find((time) => time.sigla === siglaInformada);
    if (!timeSelecionado) {
        res.status(404).send(`Não existe na série A do brasileirão um time com a sigla: ${timeSelecionado}.`);
        return
    }
    const error = modeloAtualizacao.validate(req.body).error();
    if (error) {
        res.status(400).send(error);
        return
    }
    const campos = Object.keys(req.body);
    for (let campo of campos) {
        timeSelecionado[campo] = req.body[campo];
    }
    res.status(200).send(timeSelecionado);
})

app.post('/', (req, res) => {
    const novoTime = req.body;
    const error = modeloTime.validate(novoTime).error();
    if (error) {
        res.status(400).send(error);
        return;
    }
    tabela2026.push(novoTime);
    res.status(201).send(novoTime);
});

app.delete('/:sigla', (req, res) => {
    const siglaInformada = req.params.sigla.toUpperCase();
    const indiceTimeSelecionado = tabela2026.findIndex((time) => time.sigla === siglaInformada);
    if (indiceTimeSelecionado < 0) {
        res.status(404).send('Não existe na série A do brasileirão um time com a sigla informada!');
        return
    }
    const timeRemovido = tabela2026.splice(indiceTimeSelecionado, 1);
    res.status(200).send(timeRemovido);
});


