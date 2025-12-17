"use client"


import { useEffect, useState } from "react"
//import { questions } from "../data/questionsData"
import CountdownTimer from "../components/Timer"
import Modal from "@/app/components/modal"

const Questions = () => {

    interface SelectedAnswer {
        questionNumber: number;
        selectedAnswer: string;
    }

    interface OptionItem {
        choice: string;
        answer: string;
    }

    interface Option {
        id: number;
        questionNumber: string;
        questionText: string;
        options: OptionItem[];
        correctAnswer: string
    }

    const [count, setCount] = useState(0)
    const [selectedAns, setSelectedAns] = useState({ first: '', second: '', third: '', fourth: '' })
    const [selected, setSelected] = useState('')
    const [selectedAnswers, setSelectedAnswers] = useState<SelectedAnswer[]>([])
    const [open, setOpen] = useState(false);
    const [toggle, setToggle] = useState(false)
    const [toggle2, setToggle2] = useState(false)
    const [studentClass, setStudentClass] = useState("")
    const [subject, setSubject] = useState("")
    const [questions, setQuestions] = useState<Option[]>([])


    console.log(selectedAnswers, 'dddddddddddddd', questions)

    const getSelectedAnsswers = (selectedAnswer: string, questionNumber: any) => {
        console.log(questionNumber, 'HBHBHBH')
        setSelectedAnswers(prev => {
            // Check if the questionNumber already exists
            const existingIndex = prev.findIndex(item => item.questionNumber === questionNumber);

            if (existingIndex !== -1) {
                // Update the existing entry
                const updated = [...prev];
                updated[existingIndex] = { questionNumber, selectedAnswer };
                return updated;
            } else {
                // Add new entry if not found
                return [...prev, { questionNumber, selectedAnswer }];
            }
        });

        setSelected(selectedAnswer)

        if (questionNumber === "1") {
            setSelectedAns(prev => (
                {
                    ...prev, first: selectedAnswer
                }
            ))
        }

    }

    const handleSelect = (e: any) => {
        setStudentClass(e.target.value)
        setToggle(!toggle)
    }

    const handleSubject = (e: any) => {
        setSubject(e.target.value)
        setToggle2(!toggle2)
    }

    useEffect(() => {
        const token = localStorage.getItem("token");
        const url = `http://localhost:8080/api/v1/subjects?name=${encodeURIComponent(subject)}&studentClass=${encodeURIComponent(studentClass)}`;

        if (subject !== "" && studentClass !== "") {
            console.log('NOT EMPYYYYYYYYY')
            fetch(url, {
                method: "GET",
                headers: {
                    "Authorization": `Bearer ${token}`,
                    "Content-Type": "application/json" // optional, useful if sending JSON body
                }
            })
                .then((response) => {
                    if (!response.ok) {
                        throw new Error("Network response was not ok " + response.statusText);
                    }
                    return response.json(); // parse JSON body
                })
                .then((data) => {
                    console.log(data.data[0]?.currentQuestion, 'FAFAFAFAFAF');
                    setQuestions(data.data[0]?.currentQuestion)
                })
                .catch((error) => {
                    console.error("Fetch error:", error);
                });

        }

    }, [subject, studentClass])




    return (
        <div className="flex w-[100%] h-screen justify-center items-center bg-blue-400 p-8">
            <div className="bg-white w-[80%] h-full p-2">
                <div className="flex w-full h-[100px] justify-between px-8 py-6 items-center">
                    <span className="space-y-4">

                        <p>Student Name: Munachimso Onyelo</p>
                        <span className="flex space-x-4 items-center">
                            <p>Class: </p>
                            {!toggle ?
                                <select className="h-[40px] block px-3 py-2 border border-gray-300 bg-white rounded-lg text-gray-900
                             focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500" onChange={handleSelect}>
                                    <option>Select subject</option>
                                    <option>primary1</option>
                                    <option>primary2</option>
                                    <option>primary3</option>
                                    <option>primary4</option>
                                    <option>primary5</option>
                                    <option>primary6</option>
                                    <option>primary7</option>
                                </select>
                                :
                                <p className="cursor-pointer hover:font-bold hover:text-blue-500" onClick={() => setToggle(!toggle)}>{studentClass}</p>}
                        </span>


                    </span>
                    <span className="space-y-4">
                        <span className="flex space-x-4 items-center">
                            <p>Subject:</p>
                            {!toggle2 ? <select className="h-[40px] block px-3 py-2 border border-gray-300 bg-white rounded-lg text-gray-900 
                            focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"  onChange={handleSubject}>
                                <option>Select subject</option>
                                <option>Maths</option>
                                <option>English</option>
                                <option>Science</option>
                                <option>Sports</option>
                            </select>
                                :
                                <p className="cursor-pointer hover:font-bold hover:text-blue-500" onClick={() => setToggle2(!toggle2)}> {subject}</p>
                            }
                        </span>

                        <div className="flex space-x-2  items-center"><p>Timer:</p> {questions.length !== 0 ? <CountdownTimer initialSeconds={120} /> : "0.00"}</div>
                    </span>
                </div>
                <div className="flex w-full justify-around">
                    {questions.length !== 0 ? <div >
                        <p>Question  {questions && questions[count]?.questionNumber}</p>
                    </div> :
                        <div >
                            <p className="font-bold">Questions loading...</p>
                        </div>}

                </div>

                <div className="px-8 py-6 space-y-8 my-4">


                    {
                        count <= questions.length ? (
                            <div>
                                <p>{questions && questions[count]?.questionText}</p>
                                {
                                    questions[count]?.options[0]?.answer || questions[count]?.options[1]?.answer || questions[count]?.options[2]?.answer 
                                    || questions[count]?.options[3]?.answer === "" ? <input type="text" className="py-2 px-2 rounded-md border mt-8" 
                                    placeholder="Type your answer" onChange={(e)=>getSelectedAnsswers(e.target.value, questions[count].questionNumber)}/> :
                                        questions && questions[count]?.options?.map((val, id) => (
                                            <div key={id}>

                                                <label className="flex items-center space-x-2">
                                                    {val.choice} <div className="ml-2" />
                                                    <input
                                                        type="radio"
                                                        name="answer"
                                                        value={val.answer}
                                                        checked={selectedAnswers[count]?.selectedAnswer === val.answer}
                                                        onChange={(e) => {
                                                            getSelectedAnsswers(e.target.value, questions[count].questionNumber)
                                                            console.log(e.target.value, '----------------')
                                                        }}
                                                        className="h-4 w-4 border-gray-300 text-blue-600 focus:ring-blue-500 mr-4"
                                                    />
                                                    <span> {val.answer}</span>
                                                </label>
                                            </div>
                                        ))
                                }


                            </div>
                        ) : ""
                    }

                </div>

                {
                    questions.length !== 0 ? <div className="py-8 px-8 space-x-6">
                        {
                            count > 0 ? <input type="button" value="Previous" className="bg-blue-400 py-3 px-6" onClick={() => {
                                setSelected("")
                                setCount(count - 1)
                            }
                            } /> :
                                <input type="button" value="Previous" className="bg-blue-400 py-3 px-6" />
                        }

                        {
                            count !== questions.length - 1 ? <input type="button" value="Next" className="bg-blue-400 py-3 px-6" onClick={() => {
                                setSelected("")
                                setCount(count + 1)
                            }} />
                                :
                                <input type="button" value="Submit" className="bg-blue-400 py-3 px-6" onClick={() => setOpen(true)} />
                        }
                    </div> : ""
                }


            </div>

            <Modal isOpen={open} onClose={() => setOpen(false)} questions={false}>
                <h2 className="text-md font-medium mb-3"> {selectedAnswers.length < questions.length ? "Answer all test questions" : "Are you sure you want to submit now?"}</h2>


                <div className="space-x-4">
                    {selectedAnswers.length < questions.length ? <button
                        onClick={() => setOpen(false)}
                        className="bg-red-500 text-white px-4 py-1 rounded"
                    >
                        Okay
                    </button> : (
                        <>
                            <button
                                onClick={() => setOpen(false)}
                                className="bg-red-500 text-white px-4 py-1 rounded"
                            >
                                No
                            </button>
                            <button
                                onClick={() => setOpen(false)}
                                className="bg-blue-500 text-white px-4 py-1 rounded"
                            >
                                Yes
                            </button>
                        </>
                    )}

                </div>

            </Modal>
        </div>
    )
}


export default Questions