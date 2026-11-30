
import "./App.css";

function Curso({ curso }) {
  return (
    <div className="card">
      <h2>{curso.nome}</h2>
      <p>Carga horária: {curso.cargaHoraria} horas</p>
      <p>Professor: {curso.professor}</p>
    </div>
  );
}

function App() {
  const cursos = [
    {
      id: 1,
      nome: "Informática",
      cargaHoraria: 120,
      professor: "Carlos"
    },
    {
      id: 2,
      nome: "Desenvolvimento Web",
      cargaHoraria: 80,
      professor: "Mariana"
    },
    {
      id: 3,
      nome: "Banco de Dados",
      cargaHoraria: 60,
      professor: "Roberto"
    },
    {
      id: 4,
      nome: "Programação React",
      cargaHoraria: 100,
      professor: "Ana"
    }
  ];

  return (
    <div className="container">
      <h1>Lista de Cursos</h1>

      <div className="lista-cursos">
        {cursos.map((curso) => (
          <Curso key={curso.id} curso={curso} />
        ))}
      </div>
    </div>
  );
}

export default App;
