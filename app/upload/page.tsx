"use client"

import React, { useEffect, useRef, useState } from "react"
import { Plus, Upload, Minus } from 'lucide-react';
import TiptapEditor from "@/app/components/editor"
import Modal from "../components/modal";

type Question = {
    questionNumber: number;
    questionText: string;
    options: { choice: string; answer: string }[]
    correctAnswer: string;
};



const SetQuestions = () => {


    const [open, setOpen] = useState(false);
    const [count, setCount] = useState(0)
    const [questionsList, setQuestionsList] = useState([count])
    const [data, setData] = useState([])
    const [currentQuestion, setCurrentQuestion] = useState<Question>({ questionNumber: 0, questionText: '', options: [], correctAnswer: '' })
    const [editorText, setEditorText] = useState("")
    const [optionOne, setOptionOne] = useState({ choice: 'a', answer: '' })
    const [optionTwo, setOptionTwo] = useState({ choice: 'b', answer: '' })
    const [optionThree, setOptionThree] = useState({ choice: 'c', answer: '' })
    const [optionFour, setOptionFour] = useState({ choice: 'd', answer: '' })
    const [correct, setCorrect] = useState('')
    const [storeQuestions, setStoreQuestions] = useState<Question[]>([])
    const [file, setFile] = useState(null)
    const [isFile, setIsfile] = useState(false)


    console.log(file, 'VVVVVVVVVVV')



    const handleFileChange = (e: any) => {
        const file = e.target.files[0];
        setFile(file);
        setIsfile(true)
    };


    const addQuestions = () => {
        setStoreQuestions(prev => [...prev, currentQuestion])
        setEditorText("")
        setCurrentQuestion(
            {
                questionNumber: count, questionText: '',
                options: [], correctAnswer: ''
            }
        )

        setOptionOne({ choice: '', answer: '' })
        setOptionTwo({ choice: '', answer: '' })
        setOptionThree({ choice: '', answer: '' })
        setOptionFour({ choice: '', answer: '' })
        setCorrect('')
    }

    const removeQuestion = () => {
        let newArr = [...storeQuestions]
        newArr.pop()

        setStoreQuestions(newArr)
    }

    useEffect(() => {
        setCurrentQuestion(prev => (
            {
                ...prev, questionNumber: count + 1, questionText: editorText,
                options: [optionOne, optionTwo, optionThree, optionFour], correctAnswer: correct
            }
        ))
    }
        , [editorText, optionOne, optionTwo, optionThree, optionFour, correct])



    const increamentList = () => {

        if (storeQuestions.length >= 0) {
            setCount(count + 1)
            setQuestionsList(prev => {
                return [...prev, count + 1]
            })
        }
        addQuestions()
    }

    const decreamentList = () => {

        const isLastQuestion = storeQuestions.length - count === 1;
        const noAnswerSelected = currentQuestion.correctAnswer === "";

        if (count > 0) {
            setCount(count - 1)
            setQuestionsList(prev => prev.slice(0, -1))
        }


        if (storeQuestions.length > 0 && storeQuestions.length > count) {
            removeQuestion()

        }
    }

    const filterEmptydata = () => {
        let newStore = storeQuestions.filter(item => item.questionText !== "")
        console.log(newStore, 'GHGHGHGHG')

        setStoreQuestions(newStore)
    }

    const uploadFile = async () => {
        const token = localStorage.getItem("token");
        if (!file) return;

        const formData = new FormData();
        formData.append("file", file);

        const response = await fetch("http://localhost:8080/api/v1/upload", {
            method: "POST",
            body: formData, // ✅ NO headers
            headers: {
                "Authorization": `Bearer ${token}`,
            },
        });

        const data = await response.json();
        console.log(data);
    };


    const submitQuestions = () => {
        const token = localStorage.getItem("token");
        const url = `http://localhost:8080/api/v1/add-questions`;

        let data = {
            name: "English",
            studentClass: "primary5",
            currentQuestion: storeQuestions,
            teacherUsername: "Kingsley.Ony"
        }

        console.log(data, 'TTTTTTTTTTTTTTTTT')

        fetch(url, {
            method: "POST",
            headers: {
                "Authorization": `Bearer ${token}`,
                "Content-Type": "application/json" // optional, useful if sending JSON body
            },
            body: JSON.stringify(data),
        })
            .then((response) => {
                if (!response.ok) {
                    throw new Error("Network response was not ok " + response.statusText);
                }
                return response.json(); // parse JSON body
            })
            .then((data) => {
                console.log(data, 'FAFAFAFAFAF');
            })
            .catch((error) => {
                console.error("Fetch error:", error);
            });
    }



    useEffect(() => {
        console.log(questionsList, "hdhdhdhdhdhd")
    }, [count, questionsList])

    return (
        <div className="flex w-[100%] h-screen justify-center items-center bg-blue-400 p-8">
            <div className="bg-white w-[90%] h-full p-2 overflow-scroll">
                <div className="flex w-full h-[100px] justify-between px-8 py-6">
                    <span>
                        <p>Teacher's Name: Munachimso Onyelo</p>
                        <p>Subject: Maths</p>
                        <p>Class: Primary 1</p>


                    </span>
                    <span className="space-y-4">
                        <span className="flex space-x-2 bg-blue-400 py-2 px-6 rounded-lg justisfy-center items-center"> <input type="file" onChange={handleFileChange} placeholder="Upload questions" /> <Upload /></span>
                        <select className="h-[40px] block px-3 py-2 border border-gray-300 bg-white rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                            <option>Select subject</option>
                            <option>Mathematics</option>
                            <option>English</option>
                            <option>Science</option>
                            <option>Sports</option>
                        </select>

                    </span>
                </div>

                <div className="w-full px-8 py-6 space-y-6">
                    <div className="space-y-2">
                        <p>Question count ({count + 1})</p>

                        {
                            questionsList.map((num, id) => (
                                <div key={id} className="space-y-2">
                                    <TiptapEditor setEditorText2={setEditorText} />
                                    {/* <textarea name="question" id="" className="text-sm rounded-md border-gray-300 border-[1px] w-[300px] h-[80px] pl-2 pt-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500" placeholder="Enter question"></textarea> */}
                                    <br />
                                    <div className="flex w-3/4 space-x-2">

                                        <input type="text" placeholder="option a" className="h-[40px] block px-3 py-2 border border-gray-300 bg-white rounded-lg 
                                    text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500" onChange={(e) => setOptionOne(prev => (
                                            {
                                                ...prev,
                                                choice: 'a', answer: e.target.value
                                            }
                                        ))} />
                                        <input type="text" placeholder="option b" className="h-[40px] block px-3 py-2 border border-gray-300 bg-white rounded-lg 
                                    text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500" onChange={(e) => setOptionTwo(prev => (
                                            {
                                                ...prev,
                                                choice: 'b',
                                                answer: e.target.value

                                            }))} />
                                        <input type="text" placeholder="option c" className="h-[40px] block px-3 py-2 border border-gray-300 bg-white rounded-lg 
                                    text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500" onChange={(e) => setOptionThree(prev => (
                                            {
                                                ...prev,
                                                choice: 'c',
                                                answer: e.target.value
                                            }))} />
                                        <input type="text" placeholder="option d" className="h-[40px] block px-3 py-2 border border-gray-300 bg-white rounded-lg 
                                    text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500" onChange={(e) => setOptionFour(prev => ({
                                            ...prev,
                                            choice: 'd',
                                            answer: e.target.value
                                        }))} />
                                        <input type="text" placeholder="Correct answer" className="h-[40px] block px-3 py-2 border border-gray-300 bg-white rounded-lg 
                                    text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500" onChange={(e) => setCorrect(e.target.value)} />
                                    </div>


                                </div>
                            ))
                        }

                    </div>



                </div>

                <div className="flex w-full justify-between items-center">
                    <div className="flex w-full  px-8 py-6">
                        <Minus size={42} className="cursor-pointer hover:shadow-xl hover:-translate-y-1 transition-all duration-300" onClick={() => decreamentList()} />
                        <Plus size={42} className="cursor-pointer hover:shadow-xl hover:-translate-y-1 transition-all duration-300" onClick={() => increamentList()} />
                    </div>
                    <span className="flex space-x-2 bg-blue-400 py-2 px-6 rounded-lg justisfy-center items-center">
                        {isFile ? <input type="button" value="Submit questions" onClick={() => {
                            uploadFile()
                        }} /> :
                            <input type="button" value="Submit questions" onClick={() => {
                                filterEmptydata()
                                setOpen(true)
                            }} />}

                    </span>
                </div>




            </div>

            <Modal isOpen={open} onClose={() => setOpen(false)} questions={true}>
                <h2 className="text-md font-medium mb-3"> Total questions: {storeQuestions.length}</h2>
                <div className="h-[650px] p-4 space-y-2  overflow-scroll">

                    {
                        storeQuestions.map((val, id) => (
                            <div key={id} >
                                <p>{val.questionNumber}. {val.questionText}</p>
                                <p>
                                    {val.options.map(opt => (
                                        <React.Fragment key={opt.choice}>
                                            {opt.choice}.{opt.answer}  {"    "}
                                        </React.Fragment>
                                    ))}

                                    {val.correctAnswer}
                                </p>

                            </div>
                        )
                        )}

                </div>

                <div className="space-x-4">
                    <button
                        onClick={() => {
                            submitQuestions()
                            setOpen(false)
                        }}
                        className="bg-red-500 text-white px-4 py-1 rounded"
                    >
                        Publish
                    </button>
                </div>
            </Modal>
        </div>
    )
}

export default SetQuestions