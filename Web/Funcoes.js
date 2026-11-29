document.addEventListener("click", () => {
  document.querySelector("#Prosseguir").textContent = "Você prosseguiu!";
});

const Cadastro =
document.querySelector("#Cadastro")
Cadastro.addEventListener("keydown",
function(event){

    if(event.key === "Enter") {
        event.preventDefault();
    }
})