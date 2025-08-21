import Wrapper from "./containers/Wrapper.jsx";
import Container from "./containers/Container.jsx";
import Header from "./components/main/Header.jsx";
import Footer from "./components/main/Footer.jsx";
import './assets/styles/reset.css';
import './assets/styles/app.css';
import {BrowserRouter, Route, Routes} from "react-router-dom";
import Routers from './engine/config/routers.jsx';

function App() {

    return (
        <BrowserRouter>
            <Wrapper>
                <Container>
                    <Header/>
                    <main className="main">
                        <Routes>
                            {
                                Routers.map((item) => <Route path={item.path} element={item.element}/>)
                            }
                        </Routes>
                    </main>
                    <Footer/>
                </Container>
            </Wrapper>
        </BrowserRouter>

    )
}

export default App;
