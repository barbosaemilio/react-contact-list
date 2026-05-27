import { useState } from 'react'

import { useDispatch } from 'react-redux'

import styled from 'styled-components'

import {
    remover,
    editar
} from '../../store/reducers/contatos'

const Card = styled.div`
  background-color: #C97A8D ;
  padding: 16px;
  margin-bottom: 16px;
  border-radius: 8px;
  color: #160206;
`

const Input = styled.input`
  display: block;
  margin-bottom: 8px;
  padding: 8px;
  width: 100%;
  background-color: #C97A8D ;
  border-radius:4px;
  color: #160206;

  &:disabled {
  color: #160206;
  opacity:1;
  -webkit-text-fill-color:#160206;
  }
`

const Button = styled.button`
  margin-right: 8px;
  padding: 8px;
  cursor: pointer;
  background-color:#3A2B30;
  color: #C97A8D;
  border-radius: 4px;

`

const Contato = ({ contato }) => {
    const dispatch = useDispatch()

    const [estaEditando, setEstaEditando] = useState(false)

    const [nome, setNome] = useState(contato.nome)
    const [email, setEmail] = useState(contato.email)
    const [telefone, setTelefone] = useState(contato.telefone)

    return (
        <Card>
            <Input
                disabled={!estaEditando}
                value={nome}
                onChange={(e) => setNome(e.target.value)}
            />

            <Input
                disabled={!estaEditando}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
            />

            <Input
                disabled={!estaEditando}
                value={telefone}
                onChange={(e) => setTelefone(e.target.value)}
            />

            {estaEditando ? (
                <Button
                    onClick={() => {
                        dispatch(
                            editar({
                                id: contato.id,
                                nome,
                                email,
                                telefone
                            })
                        )

                        setEstaEditando(false)
                    }}
                >
                    Salvar
                </Button>
            ) : (
                <Button onClick={() => setEstaEditando(true)}>
                    Editar
                </Button>
            )}

            <Button
                onClick={() => dispatch(remover(contato.id))}
            >
                Remover
            </Button>
        </Card>
    )
}

export default Contato