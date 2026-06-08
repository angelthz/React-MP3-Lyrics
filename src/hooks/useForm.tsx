import { useEffect, useState } from "react";
import { getCurrentFileContext } from "../context/FileUploaderContext";
import type { TagsDTO } from "../utils/MP3Tags";
import type { LyricDTO } from "./useFetchLyric";
import { logger } from "../utils/Logger";

// export interface useFormProps {
//     fetchData: (track: TrackDTO) => Promise<LyricDTO | null>;
// }

export interface FormDTO {
    title: string;
    artist: string;
    album: string;
    year?: string;
    number?: string;
    genre?: string;
    composer?: string;
    comments?: string;
}

const initForm = {
    title: "",
    artist: "",
    album: "",
    year: "",
    number: "",
    genre: "",
    composer: "",
    comments: "",
};


const useForm = (fetchData: (track: FormDTO) => Promise<LyricDTO | null>) => {
    const [formData, setFormData] = useState<FormDTO>(initForm);
    const [response, setResponse] = useState<LyricDTO | null>(null);
    const [isLoading, setIsloading] = useState(false);

    const handleChange = (e: React.ChangeEvent) => {
        let target = e.target as HTMLInputElement;
        logger.log(target.value)
        setFormData({ ...formData, [target.name]: target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        logger.log("Data Request:", formData)
        //call to use Fetch
        setIsloading(true);
        //fetch data
        let res = await fetchData(formData);

        //set data
        setResponse(res);
        // if (res)
        //     setData(res);

        setIsloading(false);
    };

    const updateFormData = (tags: TagsDTO) => {
        setFormData(tags);
    };


    const updateFormFiled = (name: string, value: string) => {
        setFormData({ ...formData, [name]: value });
    }

    return {
        formData,
        updateFormData,
        updateFormFiled,
        response,
        isLoading,
        handleChange,
        handleSubmit
    }
};

export default useForm;