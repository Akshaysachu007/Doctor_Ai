import { useState } from "react";
import api from "../api";
import '../styles/AskQuestion.css';

function AskQuestion({ selectedDocument }){

    const [question,setQuestion] = useState('');
    const[answer,setAnswer] = useState('');
    const[loading,setLoading] = useState(false);

    const askQuestion = async () => {
        if(!question || !selectedDocument){
            alert("Please enter a question and select a document.");
            return;
        }


        setLoading(true);
        const token = localStorage.getItem(
            'access_token'
        );

        try {

            const response = await api.post(
                '/ask/',
                {
                    question: question,
                    document_id: selectedDocument
                },
                {
                    headers: {
                        Authorization:
                            `Bearer ${token}`
                    }
                }
            );

            setAnswer(
                response.data.answer
            );

        } catch (error) {

            console.log(error);

        }finally{
            setLoading(false);
        }
    };


    return(
        <div className="ask-question-container">
            <h2 className="ask-question-title"> Ask Your Question</h2>
            <input
            className="ask-question-input"
            type="text"
            value={question}
            onChange={
                (e) => setQuestion(e.target.value)
            }
            />

            <button className="ask-question-button" onClick={askQuestion} disabled={loading}>
                Ask
            </button>

            {loading ? (
                <p className="ask-question-loading">Loading...</p>
            ):(
                <p className="ask-question-answer">{answer}</p>
            )}
        </div>
    );


}
export default AskQuestion;



