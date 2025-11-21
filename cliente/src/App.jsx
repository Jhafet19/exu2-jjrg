import {useState} from "react";
import {sumar} from "./modules.test/Sumar.js";


function App() {

    const [num1, setNum1] = useState(0)
    const [num2, setNum2] = useState(0)
    const [res, setRes] = useState(null)

    async function handleClick() {
        try {
            const n1 = num1
            const n2 = num2;

            const response = await sumar(n1,n2)
            setRes(response)

        } catch (e) {
            console.log(e)
        }

    }

    return (
        <>

            <nav className="navbar bg-body-tertiary">
                <div className="container-fluid">
                    <a className="navbar-brand" href="#">jhafet Jonatan Rodriguez Garcia 10 C</a>
                </div>
            </nav>
            <div className="container">

                <form className="mt-5 " onSubmit={(e) => e.preventDefault()}>

                    <input type="number"
                           onChange={(e) => setNum1(e.target.value)}
                           className="form-control"
                           value={num1}
                    />

                    <input type="number"
                           onChange={(e) => setNum2(e.target.value)}
                           className="form-control mt-3"
                           value={num2}
                    />

                    <button className="btn btn-success mt-3"
                            onClick={handleClick}

                    >SUMAR
                    </button>

                </form>

                { res !== null &&
                <h4>El resultado es {res} </h4>
                }

            </div>
        </>
    )
}

export default App
