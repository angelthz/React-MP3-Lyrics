import { useEffect, useState } from "react";
import useTextAreaGrow from "../../hooks/useTextAreaGrow";
import useTextArea from "../../hooks/useTextArea";

interface Props {
    initValue: string;
    id: string;
    name: string;
    desc: string;
    placeHolder?: string;
    handleText: (text: string) => void;
}

export default function InputTextArea(props: Props) {


    // return (
    //     <div className="pb-4">
    //         <label
    //             htmlFor={props.id}
    //             className="
    //                 w-[90%]
    //                 text-md font-semibold
    //                 block mx-auto
    //                 mb-2.5
    //             "
    //         >
    //             {props.desc}
    //         </label>
    //         <textarea
    //             className="
    //                 block w-[90%] mx-auto
    //                 bg-light-500 dark:bg-dark-900
    //                 p-8
    //                 rounded-md
    //                 outline-0
    //                 border-2 border-light-border dark:border-dark-border
    //                 focus:border-main-900 dark:focus:border-main-300
    //                 transition-[border] duration-300 ease-in-out
    //                 placeholder:font-semibold placeholder:opacity-50
    //                 placeholder:text-[#333333] dark:placeholder:text-[#cccccc]
    //                 font-semibold  text-xl leading-[1.6]
    //                 text-[#333333] dark:text-[#cccccc]
    //                 resize-none
    //             "
    //             value={content}
    //             rows={rows}
    //             autoComplete="false"
    //             name={props.name}
    //             id={props.id}
    //             placeholder={props.placeHolder}
    //             onChange={handleChange}
    //         />
    //     </div>
    // )
}