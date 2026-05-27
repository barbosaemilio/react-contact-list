import { configureStore } from '@reduxjs/toolkit'

import contatosReducer from './reducers/contatos'

export const store = configureStore({
    reducer: {
        contatos: contatosReducer
    }
})