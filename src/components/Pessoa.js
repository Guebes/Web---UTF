
    //Função para mostrar informações de uma pessoa ( sem structure )

    // function Pessoa(props){

//     return(
//         <div>
//             <img src={props.imagem} alt={props.BgImageName}></img>
//             <h3>Nome: {props.nomePessoa}</h3>
//             <h4>Idade: {props.idade}</h4>
//             <h5>Ocupação: {props.ocupacao}</h5>
//         </div>
        
//     )
// }

//Função para mostrar informações de uma pessoa ( com structure )
function Pessoa({imagem, nomePessoa, idade, ocupacao}){

    return(
        <div>
            <img src={imagem}></img>
            <h3>Nome: {nomePessoa}</h3>
            <h4>Idade: {idade}</h4>
            <h5>Ocupação: {ocupacao}</h5>
        </div>   
    )
}

export default Pessoa