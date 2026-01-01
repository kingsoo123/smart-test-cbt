"use client"
import { useRouter } from "next/navigation";




const Dashoard = () => {
    const route = useRouter()

    return (
        <div className="flex w-[100%] h-screen justify-center items-center bg-blue-400 p-8">
            <div className="bg-white w-[90%] h-full p-6">
                <p>Good morning <strong>{localStorage.getItem("firstname")}</strong></p>
                <div className="h-[50px]"></div>

                <div className="flex w-full justisfy-around items-center space-x-8">
                    <span className="bg-blue-400 rounded-2xl px-6 py-4 cursor-pointer text-white font-semibold" onClick={()=>route.push("/upload")}>
                        Create questions
                    </span>

                      <span className="bg-blue-400 rounded-2xl px-6 py-4 cursor-pointer text-white font-semibold" onClick={()=>route.push("/subjects")}>
                        View all subjects
                    </span>

                    <span className="bg-blue-400 rounded-2xl px-6 py-4 cursor-pointer text-white font-semibold" onClick={()=>route.push("/records")}>
                        View all students records
                    </span>

                     <span className="bg-red-400 rounded-2xl px-6 py-4 cursor-pointer text-white font-semibold" onClick={()=>{
                        localStorage.clear()
                        route.push("/")
                     }}>
                      Logout
                    </span>
                </div>

            </div>
        </div>
    )
}

export default Dashoard