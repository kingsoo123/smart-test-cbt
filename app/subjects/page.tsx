"use client"


import React, { useEffect, useRef, useState } from "react"
import Modal from "../components/modal";
import { CornerUpLeft, EditIcon } from 'lucide-react';
import { useRouter } from "next/navigation";
import TiptapEditor from "@/app/components/editor"
import Swal from 'sweetalert2'



interface DataType {
    id: string;
    teacherUsername: string;
    name: string;
    studentClass: string;
    scores: string;
    currentQuestion: []
}


type Question = {
    id:string;
    questionNumber: number;
    questionText: string;
    options: { choice: string; answer: string }[]
    correctAnswer: string;
};






const Subjects = () => {
    const route = useRouter()
    const [open, setOpen] = useState(false);
    const [count, setCount] = useState(0)
    const [currentQuestion, setCurrentQuestion] = useState<Question>({id:'', questionNumber: 0, questionText: '', options: [], correctAnswer: '' })
    const [data, setData] = useState<DataType[]>([])
    const [storeQuestions, setStoreQuestions] = useState<Question[]>([])
    const [update, setUpdate] = useState("")
    const [editorText, setEditorText] = useState("")
    const [optionOne, setOptionOne] = useState({ choice: 'a', answer: '' })
    const [optionTwo, setOptionTwo] = useState({ choice: 'b', answer: '' })
    const [optionThree, setOptionThree] = useState({ choice: 'c', answer: '' })
    const [optionFour, setOptionFour] = useState({ choice: 'd', answer: '' })
    const [correct, setCorrect] = useState('')
    const [loading, setLoading] = useState(false)
    const [id, setId] = useState("")
    const [questId,SetQuestId] = useState("")
    const [nos, setNos]= useState(null)



    console.log(questId, 'DDDDDDDDD', id)

    const updateQuestion = () => {
        setLoading(true)
        const token = localStorage.getItem("token");
        const url = `http://localhost:8080/api/v1/questions/${id}/${questId}/update`;

        fetch(url, {
            method: "PUT",
            headers: {
                "Authorization": `Bearer ${token}`,
                "Content-Type": "application/json" // optional, useful if sending JSON body
            },
            body: JSON.stringify(currentQuestion),
        })
            .then((response) => {
                if (!response.ok) {
                    throw new Error("Network response was not ok " + response.statusText);
                }
                return response.json(); // parse JSON body
            })
            .then((data) => {
                Swal.fire({
                    title: `Well done! ${localStorage.getItem("firstname")}`,
                    text: "Questions have been updated",
                    icon: "success"
                });

                setLoading(false)
            })
            .catch((error) => {
                console.error("Fetch error:", error);
                setLoading(false)
            });
    }


    useEffect(() => {
        const token = localStorage.getItem("token");
        const username = localStorage.getItem("username");
        const url = `http://localhost:8080/api/v1/all-subjects?username=${username}`;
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
                console.log(data.data, 'FAFAFAFAFAF');
                setData(data.data)
            })
            .catch((error) => {
                console.error("Fetch error:", error);
            });

    }
        , [])


    useEffect(() => {
        setCurrentQuestion(prev => (
            {
                ...prev, id:questId, questionNumber: count + 1, questionText: editorText,
                options: [optionOne, optionTwo, optionThree, optionFour], correctAnswer: correct
            }
        ))
    }
        , [editorText, optionOne, optionTwo, optionThree, optionFour, correct])


    return (
        <div className="flex w-[100%] h-screen  justify-center items-center bg-blue-400 p-8">
            <div className="bg-white w-[90%] h-full p-6">
                <div className='flex  justify-between py-8'>
                    <CornerUpLeft className="cursor-pointer" onClick={() => route.back()} />
                    <p className='font-semibold text-4xl underline'>
                        ALL SUBJECTS
                    </p>
                    <span className='flex space-x-4 bg-blue-400 py-2 px-6 rounded-lg justisfy-center items-center'>
                        <strong>Print</strong>
                    </span>
                </div>

                <table>
                    <tbody>
                        <tr>
                            <th>Id</th>
                            <th>Creator</th>
                            <th>Subject name</th>
                            <th>Class</th>
                            <th>Scores</th>
                            <th>Nos of questions</th>
                            <th>Action</th>
                        </tr>

                        {
                            data.map((val, id) => (
                                <tr key={id}>
                                    <td>{val.id}</td>
                                    <td>{val.teacherUsername}</td>
                                    <td>{val.name}</td>
                                    <td>{val.studentClass}</td>
                                    <td>{val.scores}</td>
                                    <td>{val.currentQuestion.length}</td>

                                    <td>
                                        {/* <button className='bg-blue-400 py-1 px-6 rounded-lg cursor-pointer' onClick={() => {
                                            setStoreQuestions(val.currentQuestion)
                                            setOpen(true)
                                            setId(val.id)
                                        }}>Edit</button> */}
                                        <EditIcon className="cursor-pointer" onClick={() => {
                                            setStoreQuestions(val.currentQuestion)
                                            setOpen(true)
                                            setId(val.id)
                                        }}/>
                                    </td>
                                </tr>
                            ))
                        }
                    </tbody>

                </table>

            </div>


            <Modal isOpen={open} onClose={() => setOpen(false)} questions={true}>
                <h2 className="text-md font-medium mb-3"> Total questions: {storeQuestions.length}</h2>
                <div className="h-[650px] p-4 space-y-2  overflow-scroll">

                    {
                        storeQuestions.map((val, id) => (
                            <div key={id} >
                                <p>{val.questionNumber}. {val.questionText}</p>
                                <span className="flex space-x-8">
                                    <p>

                                        {val.options.map(opt => (
                                            <React.Fragment key={opt.choice}>
                                                {opt.choice}.{opt.answer}  {"    "}
                                            </React.Fragment>
                                        ))}

                                        Answer=

                                        {val.correctAnswer}
                                    </p>
                                    {/* <button className="bg-white px-3 rounded-lg cursor-pointer border-1" onClick={() => {
                                        setUpdate(val.correctAnswer)
                                        SetQuestId(val.id)
                                    }}>Edit</button> */}

                                     <EditIcon className="cursor-pointer" onClick={() => {
                                           setUpdate(val.correctAnswer)
                                        SetQuestId(val.id)
                                        }}/>
                                </span>
                                {
                                    val.correctAnswer === update ? (
                                        <div className="space-y-2">
                                            <TiptapEditor setEditorText2={setEditorText} />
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
                                            <br />
                                            <button className="bg-blue-400 py-1 px-6 rounded-lg cursor-pointer" onClick={() => {
                                                updateQuestion()
                                                setUpdate("")
                                            }}>Publish</button>
                                            <br />
                                            <br />
                                        </div>
                                    ) : ""
                                }




                            </div>
                        )
                        )}

                </div>
            </Modal>
        </div>
    )
}



export default Subjects