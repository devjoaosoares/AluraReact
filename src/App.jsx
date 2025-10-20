import './App.css'

//Componentes React São Funções, Por padrão toda primeira Letra da Função é Maiuscula.//

//Passando Propriedades para Componentes React
function TituloFormulario(Propriedade) {
  return (
    <h2>
      {Propriedade.children}
    </h2>
  )
}

//Desconstruindo Children JS
function DescontruirChildren({ children }) {
  return (
    <h2>
      {children}
    </h2>
  )
}
function FormularioDeEvento() {
  return (
    <form className='FormEvento'>
      <TituloFormulario>
        Preencha para criar um Evento:
      </TituloFormulario>
      <fieldset>
        <label htmlFor="nome">
          Qual o Nome do Evento?
        </label>
          <input type='text' placeholder='Digite o Nome do Evento' id='nome'></input>
        <label htmlFor="data">
          Qual a Data do Evento?
        </label>
        <input type='text' placeholder='Digite a Data do seu Evento' id='data'></input>
      </fieldset>
    </form>
  )
}

function App() {
  return (
    <main>
      <header>
        <img src='/logo.png' alt='Logo-Tecboard'></img>
      </header>
      <section>
        <img src='/banner.png' alt='Banner-Tecboard'></img>
      </section>
      <FormularioDeEvento/>
    </main>
  )
}

export default App
