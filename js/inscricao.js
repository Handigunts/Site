document.addEventListener("DOMContentLoaded", function() {
        const eventos = {
            1: { nome: "Campeonato de FIFA Diorginho11", descricao: "Domine os gramados virtuais! O Campeonato FIFA QG te espera. Mostre suas habilidades e concorra a prêmios incríveis. Vagas limitadas, garanta já sua participação!", vagas: 15, valor: 50 },
            2: { nome: "Maratona Dos que Eras", descricao: "Desafie seus limites! A Maratona QG está chegando. Prepare seus tênis e venha fazer história conosco. Inscrições em breve!", vagas: 5, valor: 80 },
            3: { nome: "Sinuquinha do QG", descricao: "Precisão e estratégia na mesa! O Campeonato de Sinuca do QG está aberto. Afie seu taco, prepare a mira e venha disputar o título. Inscreva-se e mostre que você é o mestre da tacada!", vagas: 0, valor: 100 },
            4: { nome: "Piscininha do QG", descricao: "Noite de calor e pura diversão! A Pool Party QG vai incendiar a noite. Prepare o traje de banho e venha curtir uma festa inesquecível sob as estrelas, com DJs e bar exclusivo. Garanta seu lugar nessa celebração refrescante!", vagas: 25, valor: 60 },
            5: { nome: "Matinho no VipsBar", descricao: "Hora de relaxar e prosear! O QG convida para o 'Matinho no VipsBar'. Traga sua cuia e bomba, prepare a erva e venha compartilhar uma boa roda de chimarrão conosco. Um momento para confraternizar e curtir o fim de tarde!", vagas: 10, valor: 40 },
            6: { nome: "Truco dos Guri", descricao: "Prepare o grito e a lábia! O Campeonato de Truco do QG está formado. Chame sua dupla, embaralhe as cartas e venha disputar quem manda no blefe. Seis, ladrão! Inscrições abertas!", vagas: 30, valor: 40 },
        };

        const selectEvento = document.getElementById("select_evento");
        const containerFormulario = document.getElementById("container_formulario");
        const form = document.getElementById("formulario_inscricao");

        const infoDiv = document.createElement("div");
        infoDiv.classList.add("alert", "mt-3");
        containerFormulario.appendChild(infoDiv);

        selectEvento.addEventListener("change", function() {
            const eventoSelecionado = eventos[this.value];

            if (!eventoSelecionado) return;

            let classeAlerta = eventoSelecionado.vagas > 0 ? "alert-success" : "alert-danger";
            infoDiv.className = `alert ${classeAlerta} mt-3`;

            infoDiv.innerHTML = `
                <strong>${eventoSelecionado.nome}</strong><br>
                ${eventoSelecionado.descricao}<br>
                Vagas disponíveis: <b>${eventoSelecionado.vagas}</b><br>
                Valor da inscrição: <b>R$ ${eventoSelecionado.valor.toFixed(2)}</b>
            `;
        });

        form.addEventListener("submit", function(e) {
            e.preventDefault();
            const eventoId = selectEvento.value;

            if (!eventoId) {
                alert("Selecione um evento antes de prosseguir!");
                return;
            }

            const evento = eventos[eventoId];
            if (evento.vagas === 0) {
                alert("Desculpe, este evento está lotado!");
                return;
            }

            infoDiv.className = "alert alert-info mt-3";
            infoDiv.innerHTML = `
                ✅ Inscrição realizada com sucesso!<br>
                <b>${evento.nome}</b> - Valor: R$ ${evento.valor.toFixed(2)}<br>
                Um e-mail de confirmação foi enviado para você.
            `;
        });
    });