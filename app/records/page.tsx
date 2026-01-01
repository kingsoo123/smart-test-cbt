"use client"

import { Table } from 'antd';
import { CornerUpLeft } from 'lucide-react';
import { useRouter } from "next/navigation";
import type { TableColumnsType, TableProps } from 'antd';
import { useEffect, useState } from 'react';
import { Printer } from 'lucide-react';
import { ExportAsPdf } from "@siamf/react-export";





interface DataType {
  key: React.Key;
  name: string;
  chinese: number;
  math: number;
  english: number;
}







const columns: TableColumnsType<DataType> = [
  {
    title: 'First Name',
    dataIndex: 'firstName',
  },
  {
    title: 'Last Name',
    dataIndex: 'lastName',
  },

  {
    title: 'Subject',
    dataIndex: 'name',
    sorter: {
      compare: (a, b) => a.chinese - b.chinese,
      multiple: 3,
    },
  },
  {
    title: 'Score',
    dataIndex: 'scores',
  },

  {
    title: 'Class',
    dataIndex: 'studentClass',
  },
  {
    title: 'Date submitted',
    dataIndex: 'dateSubmited',
  },
];




const onChange: TableProps<DataType>['onChange'] = (pagination, filters, sorter, extra) => {
  console.log('params', pagination, filters, sorter, extra);
};


const Tables = () => {

  const route = useRouter()
  const [data, setData] = useState([])

  useEffect(() => {
    const token = localStorage.getItem("token");
    const url = `http://localhost:8080/api/v1/submit`;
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

  return (
    <div className="flex w-[100%] h-screen  justify-center items-center bg-blue-400 p-8">
      <div className="bg-white w-[90%] h-full p-6">
        <div className='flex  justify-between py-8'>
          <CornerUpLeft className="cursor-pointer" onClick={() => route.back()} />
          <p className='font-semibold text-4xl underline'>
            ALL STUDENTS RECORDS
          </p>
          <span className='flex space-x-4 bg-blue-400 py-2 px-6 rounded-lg justisfy-center items-center'>           
            <ExportAsPdf data={data} headers={["First Name", "Last Name", "Subjects", "Score", "Class", "Date submitted"]} title='StudentsRecord' fileName='StudentsRecord'>
              {props => <button {...props}>Export PDF</button>}
            </ExportAsPdf>
             <Printer />
          </span>
        </div>
        hehehe
        <Table<DataType> columns={columns} dataSource={data} onChange={onChange} rowKey={"id"}/>
      </div>
    </div>
  )
}

export default Tables