import {createRoot} from 'react-dom/client'
import './index.css'
import {Provider} from "react-redux";
import {store} from "./App/store.ts";
import {App} from "./App/App.tsx";
import {BrowserRouter} from 'react-router'

createRoot(document.getElementById('root')!).render(
    <BrowserRouter>
        <Provider store={store}>
            <App/>
        </Provider>

    </BrowserRouter>

)
