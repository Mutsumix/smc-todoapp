"use client";

import { addTodo } from "@/app/actions";
import { useRef } from "react";

export function TodoForm() {
  const formRef = useRef<HTMLFormElement>(null);

  async function handleSubmit(formData: FormData) {
    await addTodo(formData);
    formRef.current?.reset();
  }

  return (
    <form ref={formRef} action={handleSubmit} className="flex gap-2 sm:gap-3">
      <input
        type="text"
        name="title"
        placeholder="新しいタスクを入力..."
        required
        className="flex-1 px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-600 
                   bg-slate-50 dark:bg-slate-700 text-slate-800 dark:text-slate-100
                   placeholder:text-slate-400 dark:placeholder:text-slate-500
                   focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
                   text-sm sm:text-base transition-all duration-200"
      />
      <button
        type="submit"
        className="px-4 sm:px-6 py-3 bg-blue-500 hover:bg-blue-600 active:bg-blue-700
                   text-white font-medium rounded-xl transition-all duration-200
                   focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2
                   text-sm sm:text-base whitespace-nowrap"
      >
        追加
      </button>
    </form>
  );
}
