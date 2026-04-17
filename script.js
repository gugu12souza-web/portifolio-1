document.addEventListener("DOMContentLoaded", () => {

    const titulo = "Olá, eu sou Gustavo oliveira de sousa e este é o meu portfólio!";
    const textoCompleto = `Sou um desenvolvedor em constante evolução, sempre focado em crescer e aprender todos os dias.
Tenho grande interesse por tecnologia e busco me atualizar continuamente nas novas tendências da área.
Possuo conhecimentos em informática, o que me permite lidar com diferentes sistemas e ferramentas digitais.
Também tenho experiência em mecânica, desenvolvendo habilidades práticas e resolução de problemas.
Na área de programação, venho aprimorando minhas competências e criando projetos para fortalecer meu aprendizado.
Sou uma pessoa dedicada, comprometida e com vontade de evoluir profissionalmente.
Tenho facilidade em aprender coisas novas e me adaptar a diferentes desafios.
Busco sempre entregar o melhor resultado em tudo que me proponho a fazer.
Valorizo o trabalho em equipe e acredito que a troca de conhecimento é essencial para o crescimento.
Tenho interesse em atuar em projetos que contribuam para o desenvolvimento de soluções tecnológicas.
Estou sempre em busca de novas oportunidades para colocar em prática meus conhecimentos.
Acredito que a disciplina e a consistência são fundamentais para alcançar grandes objetivos.
Tenho como meta me tornar um profissional cada vez mais qualificado na área de tecnologia.
Procuro crescer tanto no âmbito pessoal quanto profissional, evoluindo a cada experiência.
Estou pronto para enfrentar novos desafios e contribuir de forma positiva em qualquer equipe ou projeto.`;

    let i = 0;
    let j = 0;

    const tituloElemento = document.getElementById("typing");
    const textoElemento = document.getElementById("texto");

    function escreverTitulo() {
        if (i < titulo.length) {
            tituloElemento.textContent += titulo.charAt(i);
            i++;
            setTimeout(escreverTitulo, 70);
        } else {
            escreverTexto();
        }
    }

    function escreverTexto() {
        if (j < textoCompleto.length) {
            textoElemento.textContent += textoCompleto.charAt(j);
            j++;
            setTimeout(escreverTexto, 20);
        }
    }

    escreverTitulo();
});