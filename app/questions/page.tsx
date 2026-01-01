"use client"


import { useEffect, useState } from "react"
//import { questions } from "../data/questionsData"
import { useRouter } from "next/navigation";
import CountdownTimer from "../components/Timer"
import Modal from "@/app/components/modal"
import Swal from 'sweetalert2'



const Questions = () => {

    interface SelectedAnswer {
        questionNumber: string;
        questionText: string;
        answer: string;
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
    const route = useRouter()
    const [count, setCount] = useState(0)
    const [selectedAns, setSelectedAns] = useState({ first: '', second: '', third: '', fourth: '' })
    const [selected, setSelected] = useState('')
    const [selectedAnswers, setSelectedAnswers] = useState<SelectedAnswer[]>([])
    const [open, setOpen] = useState(false);
    const [toggle2, setToggle2] = useState(false)
    const [subject, setSubject] = useState("")
    const [questions, setQuestions] = useState<Option[]>([])
    const [activeSubject, setActiveSubject] = useState<string[]>([])
    const [mark, setMark] = useState(0)
    const [scores, setScores] = useState(0)
    const [firstname, setFirstname] = useState(localStorage.getItem("firstname"))
    const [lastname, setLastname] = useState(localStorage.getItem("lastname"))
    const [username, setUsername] = useState(localStorage.getItem("username"))






    console.log(mark,'dddddddddddddd', scores)


    const estimatecorrectAnswers = () => {
        let elem = 0
        questions.forEach(item => {
            selectedAnswers.forEach(val => {
                if (item.correctAnswer === val.answer && val.questionText === item.questionText) {
                    elem = elem + 1
                }
            })
            return elem
        })


        console.log(elem * mark, 'ELEMEMEMEMEM')
        setScores(elem*mark)

        let percentage = (elem / questions.length) * 100
        let finalResult = Math.ceil(percentage)
        Swal.fire({
            title: `Well done! ${localStorage.getItem("firstname")}`,
            text: `You scored ${finalResult}%`,
            icon: "success"
        });
    }

    const getSelectedAnsswers = (answer: string, questionNumber: any, questionText: any) => {
        setSelectedAnswers(prev => {
            const existingIndex = prev.findIndex(item => item.questionNumber === questionNumber);

            if (existingIndex !== -1) {
                const updated = [...prev];
                updated[existingIndex] = { questionNumber, questionText, answer };
                return updated;
            } else {
                // Add new entry if not found
                return [...prev, { questionNumber, questionText, answer }];
            }
        });

        setSelected(answer)

        if (questionNumber === "1") {
            setSelectedAns(prev => (
                {
                    ...prev, first: answer
                }
            ))
        }

    }

    const handleSubject = (e: any) => {
        if (activeSubject.includes(e.target.value)) {
            alert("You cannot repeat subject")
        } else {
            setSubject(e.target.value)
            setToggle2(!toggle2)
        }

    }

    useEffect(() => {
        const token = localStorage.getItem("token");
        let studentClass = localStorage.getItem("stdClass")
        const url = `http://localhost:8080/api/v1/subjects?name=${encodeURIComponent(subject)}&studentClass=${encodeURIComponent(studentClass !== null && studentClass)}`;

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
                    console.log(typeof +data.data[0].scores, 'FAFAFAFAFAF');
                    let arr = data.data[0].currentQuestion.sort(() => Math.random() - 0.5)
                    setQuestions(arr)
                    setMark(+data.data[0].scores)
                })
                .catch((error) => {
                    console.error("Fetch error:", error);
                });

        }
    }, [subject])

    const submitAnswer = () => {
        estimatecorrectAnswers()        
    }

    useEffect(()=>{
        const url = "http://localhost:8080/api/v1/submit"
        const token = localStorage.getItem("token");
        let newSub: any = [...activeSubject]
        newSub.push(subject)
        if(scores !== 0){
            const data = {
            studentClass: localStorage.getItem("stdClass"),
            name: subject,
            firstName: firstname,
            lastName: lastname,
            username: username,
            scores:scores,
            StudentAnswer: selectedAnswers
        }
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
                setQuestions([])
                setSubject("")
                setToggle2(!toggle2)
                setSelectedAnswers([])
                setCount(0)
                setActiveSubject([...newSub])
            })
            .catch((error) => {
                console.error("Fetch error:", error);
            });
        }

    },[scores])




    return (
        <div className="flex w-[100%] h-screen justify-between items-center bg-blue-400 py-8">
            <div className="w-[100%] h-full flex flex-col justify-between items-center">
                <div className="bg-white w-[80%] h-full p-2">
                    <div className="flex w-full h-[100px] justify-between px-8 py-6 items-center">
                        <span className="space-y-4">

                            <p>Name: {localStorage.getItem("firstname")} {localStorage.getItem("lastname")}</p>
                            <span className="flex space-x-4 items-center">
                                <p>Class: {localStorage.getItem("stdClass")}</p>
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
                                    <option>ICT</option>
                                    <option>Civic</option>
                                     <option>Science</option>
                                </select>
                                    :
                                    <p className="cursor-pointer hover:font-bold hover:text-blue-500" onClick={() => setToggle2(!toggle2)}> {subject}</p>
                                }
                            </span>

                            <div className="flex space-x-2  items-center">
                                <p>Timer:</p> {questions.length !== 0 ? <CountdownTimer initialSeconds={120} /> : "0.00"}
                            </div>
                        </span>
                    </div>

                    <div className="flex w-full justify-around">
                        {questions.length !== 0 ? <div >
                            <p>Question  {count + 1}</p>
                        </div> :
                            <div >
                                <p className="font-bold">Hello {localStorage.getItem("firstname")} 😉, please select the subject you want.</p>
                            </div>}

                    </div>

                    <div className="px-8 py-6 space-y-8 my-4">


                        {
                            count <= questions.length ? (
                                <div>
                                    <p>{questions && questions[count]?.questionText}</p>
                                    {


                                        questions[count]?.options.every(opt => !opt.answer) ? 
                                        <input type="text" className="py-2 px-2 rounded-md border mt-3 border-0 
                                    border-b-2 border-gray-400 focus:border-blue-500 focus:outline-none"
                                            placeholder={selectedAnswers[count]?.answer !== ""
                                                && questions[count]?.options.every(opt => !opt.answer) ? selectedAnswers[count]?.answer :
                                                "Type your answer"} onChange={(e) => getSelectedAnsswers(e.target.value, questions[count].questionNumber, questions[count].questionText)} /> :

                                                questions[count]?.options.filter(val=> val.answer !== "" ).length === 2 ? questions[count]?.options.filter(val=> val.answer !== "" ).map((val,id)=>(
                                                    <div key={id}>

                                                    <label className="flex items-center space-x-2">
                                                        {val.choice} <div className="ml-2" />
                                                        <input
                                                            type="radio"
                                                            name="answer"
                                                            value={val.answer}
                                                            checked={selectedAnswers[count]?.answer === val.answer}
                                                            onChange={(e) => {
                                                                getSelectedAnsswers(e.target.value, questions[count].questionNumber, questions[count].questionText)
                                                                console.log(e.target.value, '----------------')
                                                            }}
                                                            className="h-4 w-4 border-gray-300 text-blue-600 focus:ring-blue-500 mr-4"
                                                        />
                                                        <span> {val.answer}</span>
                                                    </label>
                                                </div>
                                                )) :
                                            questions && questions[count]?.options?.map((val, id) => (
                                                <div key={id}>

                                                    <label className="flex items-center space-x-2">
                                                        {val.choice} <div className="ml-2" />
                                                        <input
                                                            type="radio"
                                                            name="answer"
                                                            value={val.answer}
                                                            checked={selectedAnswers[count]?.answer === val.answer}
                                                            onChange={(e) => {
                                                                getSelectedAnsswers(e.target.value, questions[count].questionNumber, questions[count].questionText)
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
                                    onClick={() => {
                                        submitAnswer()
                                        setOpen(false)
                                    }}
                                    className="bg-blue-500 text-white px-4 py-1 rounded"
                                >
                                    Yes
                                </button>
                            </>
                        )}

                    </div>


                </Modal>


                <div className="w-full flex justify-start py-4">
                    <div className="w-full p-8">
                        <span className="w-[150px] h-[50px] bg-red-400 py-4 px-6 rounded-2xl font-bold cursor-pointer text-white" onClick={() => {
                            localStorage.clear()
                            route.push("/")

                        }}>Logout</span>
                    </div>
                </div>
            </div>


        </div>
    )
}


export default Questions