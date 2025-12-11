"use client"

import React, { useEffect, useState } from "react"
import { Plus, Upload, Minus } from 'lucide-react';
import StarterKit from "@tiptap/starter-kit";
import TiptapEditor from "@/app/components/editor"

type Question = {
    questionNumber: number;
    questionText: string;
    options: { choice: string; answer: string }[]
    correctAnswer: string;
};



const SetQuestions = () => {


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



    console.log(typeof currentQuestion.correctAnswer, "SASASASASA", storeQuestions.length - count, 'GDGDGD', count, storeQuestions)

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
        if (storeQuestions.length >= 0 && currentQuestion.correctAnswer !== "") {
            setCount(count + 1)
            addQuestions()
            setQuestionsList(prev => {
                return [...prev, count + 1]
            })
        }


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



    useEffect(() => {
        console.log(questionsList, "hdhdhdhdhdhd")
    }, [count, questionsList])

    return (
        <div className="flex w-[100%] h-screen justify-center items-center bg-blue-400 p-8">
            <div className="bg-white w-[90%] h-full p-2 overflow-scroll">
                <div className="flex w-full h-[100px] justify-between px-8 py-6">
                    <span className="space-y-4">
                        <p>Teacher's Name: Munachimso Onyelo</p>
                        <p>Class: Primary 1</p>


                    </span>
                    <span className="space-y-4">
                        <span className="flex space-x-2 bg-blue-400 py-2 px-6 rounded-lg justisfy-center items-center"> <input type="button" value="Import questions" /> <Upload /></span>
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
                                                answer: e.target.value

                                            }))} />
                                        <input type="text" placeholder="option c" className="h-[40px] block px-3 py-2 border border-gray-300 bg-white rounded-lg 
                                    text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500" onChange={(e) => setOptionThree(prev => (
                                            {
                                                ...prev,
                                                answer: e.target.value
                                            }))} />
                                        <input type="text" placeholder="option d" className="h-[40px] block px-3 py-2 border border-gray-300 bg-white rounded-lg 
                                    text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500" onChange={(e) => setOptionFour(prev => ({
                                            ...prev,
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
                    <span className="flex space-x-2 bg-blue-400 py-2 px-6 rounded-lg justisfy-center items-center"> <input type="button" value="Submit questions" /></span>
                </div>




            </div>
        </div>
    )
}

export default SetQuestions