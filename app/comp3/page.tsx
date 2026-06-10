"use client"

import Link from "next/link"
import { useState } from "react";
import { students } from "../data/data";

export default function Comp3(){

    // 컴포넌트에서 다른 컴포넌트로 이동
    // html => html / html -> 서버 / 컴포넌트 -> 컴포넌트
    // 데이터 전달방식 2가지
    // 1. Path Variable => /com1/2/4
    // 2. Query String => /comp1?id=1&page=3

    // path variable => params 객체로 접근 ([id] 동적폴더 사용)
    // query String => searchParams 객체로 접근 (?key=value&key=value)

    const id = '1234';

    // query String으로 param 으로 idName, age 전송
    // idName, age => input
    const [inputs, setInputs] = useState({
        idName:'',
        age:''
    });

    const onChange = (e: any) =>{
        setInputs({})
    }

    return(
        <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
            <main className="flex flex-1 w-full max-w-3xl flex-col items-center py-32 px-16 bg-white dark:bg-black sm:items-start">
            <h1 className="text-3xl text-bold">comp3 page</h1>
            <div className="flex flex-col items-center gap-3">
                {/* path variable 방식으로 param.tsx 컴포넌트에 값을 전달 */}
                <Link href={`/param/${id}`}>path variable로 데이터 전달 </Link>
            
                {/* query string 방법으로 param2 */}
                <Link href={`/param2?id=1234&nick=abcd`}>query String으로 데이터 전달</Link>
            </div>

            <div className="flex-col items-center gap-3">
                <input type="text" name="idName" value={idName}/>
                <input type="text" name="age" value={age}/>
                <Link href={`/param?`}>
                    <button className="bg-blue-500 text-white ml-3 px-4 py-2 rounded"
                    >전송</button>
                </Link>
            </div>

            <div>
                {/* students 데이터를 가져와서 출력 */}
                {/* students 데이터를 클릭하면 학생의 이름을 param3/name 으로 전달 */}
                {/* 한 폴더안에 동적 폴더가 여러개면 error / 
                    한폴더(한경로)안에 page.tsx 여러개면 error */}
                    {
                        students.map(s => (
                        <Student std={s} key={s.id} />))
                    }
            </div>
            </main>
        </div>
    )
}