export function fazerBolo(velas) {
    const leite = "01";
    const farinha = "02";
    const ovos = "03";
    const ingredientes = [leite, farinha, ovos];

    const bolo = {
        ingredientes,
        tempoParaAssar: 60,
        velas
    }

    return bolo;
}

export function fazerBolo2(velas, assarBolo) {
    const leite = "01";
    const farinha = "02";
    const ovos = "03";
    const ingredientes = [leite, farinha, ovos];

    const bolo = {
        ingredientes,
        tempoParaAssar: 60,
        velas
    }

    assarBolo(bolo);

    return bolo;
}