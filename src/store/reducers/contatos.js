import { createSlice } from '@reduxjs/toolkit'

const initialState = [
        {
        id: 1,
        nome: '',
        email: '',
        telefone: ''
    }
]

const contatosSlice = createSlice({
    name: 'contatos',

    initialState,

    reducers: {
        adicionar: (state, action) => {
            state.push(action.payload)
        },

        remover: (state, action) => {
            return state.filter(
                contato => contato.id !== action.payload
            )
        },

        editar: (state, action) => {
            const indexContato = state.findIndex(
                contato => contato.id === action.payload.id
            )

            if (indexContato >= 0) {
                state[indexContato] = action.payload
            }
        }
    }
})

export const {
    adicionar,
    remover,
    editar
} = contatosSlice.actions

export default contatosSlice.reducer