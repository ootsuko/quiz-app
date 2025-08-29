import { useState } from 'react';
import './App.css';

function App() {

  const [currentQuestion, setCurrentQuestion ] = useState(0);
// フィードバック画面のState管理
const [next, setNext] = useState(false);
// ユーザーの回答履歴のState管理
const [ answers, setAnswers] = useState([]);
// scoreの管理
const [ score, setScore] = useState(0);
// 〇か×か管理
const [ feedback, setFeedback] = useState(null);

  const handleAnswer = (answer)=> {
    // console.log(answer);
    // ユーザーの回答履歴
    const  newAnswer = {
    // 問題
      question: quizData[currentQuestion].question,
      // 自分の回答
      answer: answer,
      // 回答の成否　ユーザーの解答とquizDataのcurrrectが同じならtrue
      correct: answer === quizData[currentQuestion].correct,
    };
    // console.log(answer);
    // 問題が正解していた場合　 scoreを+1
    if (newAnswer.correct) {
      // setScore(score +1);
      // 同じ意味  以下の書き方が推薦されている(直前のstateに対して+1)
      setScore((prevScore) => prevScore + 1);
     setFeedback( '〇')
    }else {
      // 不正解の場合
      setFeedback('×');
    }
     setAnswers([... answers, newAnswer]);
    console.log(newAnswer);
    // フィードバッグ画面のstateをfalseからtrueに変更
    setNext(true); 
  }
  
  return (
    <div className='quiz-container'>
      <div className='question-section'>
        <h1>問題{currentQuestion + 1}/{quizData.length}</h1>
        <h2>{quizData[currentQuestion].question}</h2>

      {next ? () : () }

    <div ｃｌａｓｓＮａｍｅme="answer-section">
      {quizData[currentQuestion].options.map((item, index)=>(
        <button key={index} onClick={() => handleAnswer(item)} className={`quiz-option-button option-${index}`}>{item}</button>
      ))}
      </div>
    </div>
    </div>
    
  );
}

export default App;

const quizData=[
{
  question: "太陽系で最も大きい惑星ははどれですか？",
  options: ["地球","火星","金星","木星"],
  correct: "木星",
},
{
question: "次のうち、哺乳類ではない動物はどれですか？",
options: ["カンガルー","ゴリラ","ペンギン","カバ"],
correct: "ペンギン",
},
{
question:"モナ・リザを書いた画家は誰ですか？",
options: [
  "レオナルド・ダ・ヴィンチ",
  "ミケランジェロ",
  "フィンセント・ヴァン・ゴッホ",
  "クロード・モネ",
],
correct:"レオナルド・ダ・ヴィンチ"  
},
{
  question: 
    "以下の食材の中で、一般的には果物として認識されていないものはどれですか？",
    options: ["トマト","リンゴ","ぶどう","ブロッコリー","バナナ"],
    correct: "ブロッコリー",
},
];
