import React, { useState } from "react";
import Axios from "axios";

export default function CadastroAluno(props) {
  const [values, setValues] = useState({});

  const handleChangeValues = (event) => {
    const { name, value } = event.target;
    setValues((prevValue) => ({
      ...prevValue,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault(); // Impede a página de dar F5 no envio

    Axios.post("http://localhost:3001/register", {
      nome: values.nome,
      idade: values.idade,
    })
      .then((response) => {
        console.log("Cadastrado com sucesso:", response.data);
        // Se o seu componente pai passar uma função para recarregar a lista, chame ela aqui:
        if (props.onCadastrarSuccess) {
          props.onCadastrarSuccess();
        }
      })
      .catch((error) => {
        console.error("Erro ao cadastrar:", error);
      });
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="bg-primary p-3 mt-3 p-4 rounded text-white">
            <h2>Cadastro de Aluno</h2>
            <form onSubmit={handleSubmit}>
              <div className="form-group mb-3">
                <label htmlFor="nome">Nome:</label>
                <input
                  type="text"
                  name="nome"
                  className="form-control"
                  onChange={handleChangeValues}
                />
              </div>

              <div className="form-group mb-3">
                <label htmlFor="idade">Idade:</label>
                <input
                  type="number"
                  name="idade"
                  className="form-control"
                  onChange={handleChangeValues}
                />
              </div>

              <button type="submit" className="btn btn-light">
                Cadastrar
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}