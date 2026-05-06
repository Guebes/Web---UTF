import React, {useState, useEffect} from 'react'
import {Link} from 'react-router-dom'

const vetUsers = [

    {id:1, nome:"Lucas", email:"lucas@gmail.com"},
    {id:2, nome:"Matheus", email:"Matheus@gmail.com"}
]

function Users(){

    const [usuarios, setUsuarios] = useState([])

    useEffect(() => {

        setUsuarios(vetUsers)
    }, [])

    return (
        <div>
            <h2>Lista de Usuários</h2>
            <ul>
                {usuarios.map((user) => (
                    <li key={user.id}>
                        <Link to={`/usuarios/${user.id}`}>
                            Ver detalhes de {user.nome}
                        </Link>
                    </li>
                ))}
            </ul>
        </div>
    )

}

export default Users;