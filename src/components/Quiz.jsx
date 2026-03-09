import Quiz from "./components/Quiz"

export default function App() {
  const quizData = {
    question: "Какая планета ближе всего к Солнцу?",
    options: ["Земля", "Венера", "Меркурий", "Марс"],
    correct: "Меркурий"
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>Викторина</h1>

      <Quiz
        question={quizData.question}
        options={quizData.options}
        correct={quizData.correct}
      />

    </div>
  )
}