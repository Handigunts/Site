
document.getElementById("formulario_evento").addEventListener("submit", function (e) {
    e.preventDefault();
    cadastrarEvento();
});

function cadastrarEvento() {
    const nome = document.getElementById("nome").value.trim();
    const carga = document.getElementById("carga_horaria").value;
    const valor = document.getElementById("valor").value;
    const inicio = document.getElementById("data_inicio").value;
    const fim = document.getElementById("data_fim").value;
    const descricao = document.getElementById("descricao").value.trim();

    if (new Date(fim) < new Date(inicio)) {
        alert("A data de encerramento não pode ser antes da data de início!");
        return;
    }

    const evento = { nome, carga_horaria: carga, valor, data_inicio: inicio, data_fim: fim, descricao };

    
    let eventos = [];
    if (localStorage.getItem("eventos")) {
        eventos = JSON.parse(localStorage.getItem("eventos"));
    }
    eventos.push(evento);
    localStorage.setItem("eventos", JSON.stringify(eventos));

    
    const container = document.getElementById("retorno_evento");
    if (!container) {
        console.error("Elemento #retorno_evento não existe no HTML.");
        return;
    }

    container.innerHTML = `
      <div class="card border-info mb-3 text-dark">
        <div class="card-header bg-info fw-bold">✅ Evento Criado</div>
        <div class="card-body">
            <h5 class="card-title">${nome}</h5>
            <p class="card-text mb-1"><strong>Início:</strong> ${inicio}</p>
            <p class="card-text mb-1"><strong>Fim:</strong> ${fim}</p>
            <p class="card-text mb-1"><strong>Carga Horária:</strong> ${carga}h</p>
            <p class="card-text mb-1"><strong>Valor:</strong> R$ ${valor}</p>
            <p class="card-text mt-2"><strong>Sobre:</strong> ${descricao.substring(0, 80)}...</p>
        </div>
      </div>
    `;

    alert("Evento cadastrado com sucesso e exibido na página!");
    document.getElementById("formulario_evento").reset();
}


document.getElementById("btn_cancelar").addEventListener("click", function (e) {
    e.preventDefault();
    document.getElementById("formulario_evento").reset();
});
