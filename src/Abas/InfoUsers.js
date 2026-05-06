import React from 'react';
import { useParams } from 'react-router-dom';

const vetUsers = [
    {id: 1, nome: "Lucas", email: "lucas@gmail.com"},
    {id: 2, nome: "Matheus", email: "Matheus@gmail.com"}
];

function InfoUsers() {

    const { id } = useParams()
    const usuario = vetUsers.find((u) => u.id === parseInt(id))

    if (!usuario) {
        return <p>Usuário não encontrado!</p>
    }

    return (
        <div>
            <h2>Detalhes do Usuário</h2>
            <p><strong>Nome:</strong> {usuario.nome}</p>
            <p><strong>Email:</strong> {usuario.email}</p>
        </div>
    )
}

export default InfoUsers