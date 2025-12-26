"use client"


import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { BarLoader } from "react-spinners";



export default function Home() {
    const route = useRouter()
    const [isLogin, setIsLogin] = useState(true);
    const [isTeacher, setIsTeacher] = useState(false)
    const [createUser, setCreateUser] = useState({ firstname: '', lastname: '', username: '', password: '', studentClass: '' });
    const [message, setMessage] = useState("")
    const [loginUser, setLoginUserr] = useState({ username: '', password: '' })
    const [loading, setLoading] = useState(false)

    const routeCall = (token: string, username: string) => {
        const url = `http://localhost:8080/api/v1/user?username=${username}`

        fetch(url, {
            method: "GET",
            headers: {
                "Authorization": `Bearer ${token}`,
                "Content-Type": "application/json"
            }
        })
            .then((response) => {
                if (!response.ok) {
                    throw new Error("Network response was not ok " + response.statusText);
                }
                return response.json(); // parse JSON body
            })
            .then((data) => {
                if (data.data.studentClass === "") {
                    localStorage.setItem("firstname", data.data.firstname)
                    localStorage.setItem("lastname", data.data.lastname)
                    localStorage.setItem("username", data.data.username)
                    route.push("/dashboard")

                } else {
                    localStorage.setItem("firstname", data.data.firstname)
                    localStorage.setItem("lastname", data.data.lastname)
                    localStorage.setItem("stdClass", data.data.studentClass)
                    localStorage.setItem("username", data.data.username)
                    route.push("/questions")
                }

                console.log(data.data, 'FAFAFAFAFAF::::::::::');
            })
            .catch((error) => {
                console.error("Fetch error:", error);
            });

    }

    const handleSubmit = () => {
        setLoading(true)
        if (!isLogin) {
            fetch("http://localhost:8080/api/v1/create-user", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(createUser),
            })
                .then(res => {
                    if (!res.ok) throw new Error("Request failed: " + res.status);
                    return res.json();
                })
                .then(data => {
                    setMessage(data.data)
                    console.log(data)
                    setLoading(false)
                })
                .catch(err =>{
                    setLoading(false)
                    console.error(err)
                });
        } else {

            fetch("http://localhost:8080/api/v1/auth/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(loginUser),
            })
                .then(res => {
                    if (!res.ok) throw new Error("Request failed: " + res.status);
                    return res.json();
                })
                .then(data => {
                    //setMessage(data.data)
                    localStorage.setItem('token', data.data)
                    setTimeout(() => {
                        routeCall(data.data, loginUser.username)
                    }, 3000);

                    setLoading(false)
                })
                .catch(err => {
                    setLoading(false)
                    console.error(err)
                });
        }



    }


    //

    return (
        <div className="flex w-full h-screen justify-between items-center">
            <div className="flex w-[50%] h-screen justify-center items-center">
                <div className="w-[400px] h-[600px] rounded-lg border-1 border-gray-200 bg-blue-500 py-8 shadow-lg ">
                    <p className="text-center text-[22px] font-bold text-white">
                        {isLogin ? "Login" : "Register"}
                    </p>
                    <br></br>
                    <br></br>

                    {isLogin ?
                        <div className="flex flex-col w-full justify-center items-center">
                            <input type="text" placeholder="Enter user name" className="bg-white h-[40px] rounded-sm w-[300px] px-1" onChange={(e) => setLoginUserr(prev => ({ ...prev, username: e.target.value }))} />
                            <br />
                            <input type="text" placeholder="Enter password " className="bg-white h-[40px] rounded-sm w-[300px] px-1" onChange={(e) => setLoginUserr(prev => ({ ...prev, password: e.target.value }))} />
                            <br />
                        </div>
                        : (
                            <div className="flex flex-col w-full justify-center items-center">
                                <input type="text" placeholder="Enter first name" className="bg-white h-[40px] rounded-sm w-[300px] px-1" onChange={(e) => setCreateUser(prev => ({ ...prev, firstname: e.target.value }))} />
                                <br />
                                <input type="text" placeholder="Enter last name " className="bg-white h-[40px] rounded-sm w-[300px] px-1" onChange={(e) => setCreateUser(prev => ({ ...prev, lastname: e.target.value }))} />
                                <br />
                                {/* <input type="text" placeholder="Enter user name " className="bg-white h-[40px] rounded-sm w-[300px] px-1" />
                        <br /> */}

                                {/* <input type="text" placeholder="Enter student class " className="bg-white h-[40px] rounded-sm w-[300px] px-1" />
                        <br /> */}

                                {isTeacher ? "" : <select className="w-[300px] h-[40px] block px-3 py-2 border border-gray-300 bg-white rounded-lg 
                            text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500" onChange={(e) => setCreateUser(prev => ({ ...prev, studentClass: e.target.value }))}>
                                    <option>Select class</option>
                                    <option>Primary1</option>
                                    <option>Primary2</option>
                                    <option>Primary3</option>
                                    <option>Primary4</option>
                                    <option>Primary5</option>
                                    <option>Primary6</option>
                                    <option>Primary7</option>
                                </select>}


                            </div>
                        )}
                    <br />
                    <div className="flex w-full justify-center items-center">
                        <input type="button" value="Submit" className="bg-blue border-2 border-white h-[40px] rounded-sm w-[150px] px-1 text-white hover:shadow-xl 
                    hover:-translate-y-1 transition-all duration-300" onClick={() => handleSubmit()} />
                    </div>
                    <br></br>
                    <p className="text-center">{message}</p>
                    <br></br>
                    {!isLogin ? <p className="text-center text-[16px] text-white cursor-pointer" onClick={() => {
                        setIsLogin(!isLogin), setMessage("")
                    }}>Login</p>
                        :
                        <p className="text-center text-[16px] text-white cursor-pointer" onClick={() => {
                            setIsLogin(!isLogin), setMessage("")
                        }}>Register</p>}


                    <br></br>
                    {/* {isLogin ? "" : <div className="flex w-full justify-center items-center cursor-pointer">
                        <p className="text-center text-[16px] text-white hover:shadow-xl hover:-translate-y-1 transition-all duration-300" onClick={() => {
                            setIsTeacher(!isTeacher)
                        }
                        } >Student</p><div />
                        <p className="text-center text-[16px] text-white">---</p>
                        <p className="text-center text-[16px] text-white hover:shadow-xl hover:-translate-y-1 transition-all duration-300" onClick={() => {
                            setIsTeacher(!isTeacher)
                        }}>Teacher</p>
                    </div>} */}
                    <div className="flex justify-center items-center w-full">
                        <BarLoader
                            aria-label="Loading Spinner"
                            data-testid="loader"
                            loading={loading}
                        />
                    </div>

                </div>

            </div>

            <div className="flex w-[50%] h-screen justify-center items-center">
                <Image src={"/assets/pic.jpg"} alt="Students" width={600} height={900} className="w-full h-full rounded-l-4xl rounded-r-none object-cover" />
            </div>
        </div>

    );
}