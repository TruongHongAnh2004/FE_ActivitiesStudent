import Image from "next/image";
import { ChangeEvent, DragEvent, useRef, useState } from "react";

interface Message {
    id: string;
    type: string;
    text: string;
    timestamp: number;
    status: string;
}

export default function Main() {
    const [image, setImage] = useState<string | null>(null);
    const [messageId, setMessageId] = useState<number>(0);
    const [messages, setMessages] = useState<Message[]>([]);
    const [message, setMessage] = useState<string>("");

    const imageObjectName = useRef(null);

    const fileInputRef = useRef<HTMLInputElement>(null);

    const uploadFile = async (file: File) => {
        const formData = new FormData();

        formData.append("file", file);

        try {
            const response = await fetch(
                "http://127.0.0.1:8000/extract/upload/image",
                {
                    method: "POST",
                    body: formData,
                },
            );

            const data = await response.json();
            imageObjectName.current = data["object_name"];
        } catch (error) {
            console.error("Error uploading:", error);
        }
    };

    const handleFiles = async (files: FileList | null) => {
        if (!files || files.length === 0) return;

        const file = files[0];
        if (file && file.type.startsWith("image/")) {
            const imageUrl = URL.createObjectURL(file);
            setImage(imageUrl);

            await uploadFile(file);
        }
    };

    const onDrop = async (e: DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        await handleFiles(e.dataTransfer.files);
    };

    const onInputChange = async (e: ChangeEvent<HTMLInputElement>) => {
        await handleFiles(e.target.files);
    };

    const triggerUpload = () => {
        fileInputRef.current?.click();
    };

    const sendQuestionAPI = async (question: string) => {
        try {
            const response = await fetch(
                `http://127.0.0.1:8000/extract/ask?question=${question}&object_name=${imageObjectName.current}`,
            );

            const data = await response.json();
            console.log(data)

            setMessageId(messageId + 1);
            setMessages((prev) => [
                ...prev,
                {
                    id: "msg_" + messageId.toString().padStart(3, "0"),
                    type: "AI",
                    text: data["answer"],
                    timestamp: Math.floor(Date.now() / 1000),
                    status: "sent",
                },
            ]);
        } catch (error) {
            console.error("Error uploading:", error);
        }
    };

    const sendQuestion = async () => {
        setMessageId(messageId + 1);
        setMessages((prev) => [
            ...prev,
            {
                id: "msg_" + messageId.toString().padStart(3, "0"),
                type: "ME",
                text: message,
                timestamp: Math.floor(Date.now() / 1000),
                status: "sending",
            },
        ]);

        setMessage("");

        await sendQuestionAPI(message);
    };

    const inputMessage = (e: ChangeEvent<HTMLTextAreaElement>) => {
        setMessage(e.target.value);
    };

    return (
        <div className="w-full h-screen flex p-5 gap-5">
            <div className="relative w-3/4 h-full flex justify-center items-center">
                {image ? (
                    <Image
                        src={image}
                        alt="Preview"
                        fill
                        className="object-contain"
                        unoptimized
                    />
                ) : (
                    <div
                        className="border border-gray-500 border-dashed rounded-lg h-2/5 w-3/5 flex justify-center items-center"
                        onDragOver={(e: DragEvent<HTMLDivElement>) =>
                            e.preventDefault()
                        }
                        onDrop={onDrop}
                        onClick={triggerUpload}
                    >
                        <p>
                            Drag & Drop an image here, or <b>click to browse</b>
                        </p>

                        <input
                            type="file"
                            hidden
                            ref={fileInputRef}
                            onChange={onInputChange}
                            accept="image/*"
                        />
                    </div>
                )}
            </div>

            <div className="w-1/4 h-full flex flex-col border rounded-lg">
                <div className="grow p-3">
                    {messages.map((msg) => {
                        const isMe = msg.type === "ME";
                        return (
                            <div
                                key={msg.id}
                                className={`flex w-full mb-2 ${isMe ? "justify-end" : "justify-start"}`}
                            >
                                <div
                                    className={`max-w-[75%] px-4 py-2 text-sm shadow-sm 
                  ${
                      isMe
                          ? "bg-gray-700 text-white rounded-2xl"
                          : "bg-white text-gray-600 border border-gray-200 rounded-2xl"
                  }`}
                                >
                                    {msg.text}
                                </div>
                            </div>
                        );
                    })}
                </div>

                <div className="flex border-t items-center">
                    <textarea
                        name="chat"
                        className="grow py-1 px-3 resize-none focus:outline-none focus:ring-0"
                        rows={1}
                        value={message}
                        onChange={inputMessage}
                    ></textarea>

                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth={1.5}
                        stroke="currentColor"
                        className={`size-6 mx-1 cursor-pointer ${image ? "" : "pointer-events-none"}`}
                        onClick={sendQuestion}
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M6 12 3.269 3.125A59.769 59.769 0 0 1 21.485 12 59.768 59.768 0 0 1 3.27 20.875L5.999 12Zm0 0h7.5"
                        />
                    </svg>
                </div>
            </div>
        </div>
    );
}
