import { useState } from 'react'

import { useDispatch } from 'react-redux'

import styled from 'styled-components'

import InputMask from 'react-input-mask'

import { adicionar } from '../../store/reducers/contatos'

const Form = styled.form`
  margin-bottom: 32px;
  max-width: 900px;
  margin-left:auto;
  margin-right: auto;
  display: flex;
  align-items: center;
  gap:8px;
`

const Input = styled.input`
  padding: 15px 10px;
  margin-right: 8px;
  background-color: #C97A8D;
  border-radius: 4px;
  border:none;
  color: #160206;
  flex: 1;
  
  &::placeholder {
  color: #160206;
  }
`

const Button = styled.button`
  padding: 8px;
  cursor: pointer;
  background-color: #C97A8D;
  border-radius:4px;
`

const Formulario = () => {
    const dispatch = useDispatch()

    const [nome, setNome] = useState('')
    const [email, setEmail] = useState('')
    const [telefone, setTelefone] = useState('')

    const cadastrarContato = (e) => {
        e.preventDefault()

        dispatch(
            adicionar({
                id: Date.now(),
                nome,
                email,
                telefone: telefone
            })
        )

        setNome('')
        setEmail('')
        setTelefone('')
    }

    return (
        <Form onSubmit={cadastrarContato}>
            <Input
                type="text"
                placeholder="Nome completo"
                value={nome}
                onChange={(e) => setNome(e.target.value)}
            />

            <Input
                type="email"
                placeholder="E-mail"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
            />

            <Input
                as={InputMask}
                mask= "(99) 99999-9999"
                type="text"
                placeholder="(99) 99999-9999"
                value={telefone}
                onChange={(e) => setTelefone(e.target.value)}
            />

            <Button type="submit">
                Adicionar
            </Button>
        </Form>
    )
}

export default Formulario