import { useSelector } from 'react-redux'
import styled from 'styled-components'
import Formulario from './components/Formulario'
import Contato from './components/Contato'

import GlobalStyles from './styles/GlobalStyles'

const Footer = styled.footer`
  text-align: center;
  color: #C97A8D;
  font-size: 16px;
  padding: 16px;
  margin-top: 32px;
`
function App() {
  const contatos = useSelector(
    state => state.contatos
  )

  return (
    <>
      <GlobalStyles />

      <h1>Lista de Contatos</h1>

      <Formulario />

      {contatos.map(contato => (
        <Contato
          key={contato.id}
          contato={contato}
        />
      ))}
      <Footer>
        Projeto desenvolvido para fins pedagógicos — Emilio Barbosa
      </Footer>
    </>
  )
}

export default App