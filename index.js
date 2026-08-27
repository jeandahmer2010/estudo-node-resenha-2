async function chama_back(){
    const campotexto = document.getElementById('resposta');
    campotexto.innerText = "carregando";
    
    try{
        const respostaservidor = await fetch('127.0.0.1:3000');
        const resenha = await respostaservidor.json();
        campotexto.innerText = resenha.mensagem
    } catch (erro) {
        campotexto.innerText = "Erro ao tentar servidor. . .";
        console.error(erro);

    }
    
}