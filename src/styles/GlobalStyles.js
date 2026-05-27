import { createGlobalStyle } from 'styled-components'

const GlobalStyles = createGlobalStyle`
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    font-family: sans-serif;
  }

  body {
    background-color: #3A2B30;
    padding: 40px;
    max-width: 900px;
    margin: 0 auto;

    h1 {
    font-size:32px;
    color:#C97A8D; 
    text-align: center;
    margin-bottom: 32px;
    }
  }
`

export default GlobalStyles