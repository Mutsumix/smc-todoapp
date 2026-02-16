"use client";

import { useState } from "react";
import { Todo } from "@/db/schema";
import { toggleTodo, deleteTodo, updateTodo } from "@/app/actions";

interface TodoItemProps {
  todo: Todo;
}

export function TodoItem({ todo }: TodoItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(todo.title);

  async function handleToggle() {
    await toggleTodo(todo.id);
  }

  async function handleDelete() {
    await deleteTodo(todo.id);
  }

  async function handleUpdate() {
    if (editTitle.trim() && editTitle !== todo.title) {
      await updateTodo(todo.id, editTitle);
    }
    setIsEditing(false);
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Enter") {
      handleUpdate();
    } else if (e.key === "Escape") {
      setEditTitle(todo.title);
      setIsEditing(false);
    }
  }

  return (
    <li
      className={`group flex items-center gap-3 p-3 sm:p-4 rounded-xl transition-all duration-200
                  ${
                    todo.completed
                      ? "bg-slate-50 dark:bg-slate-700/50"
                      : "bg-white dark:bg-slate-700 hover:bg-slate-50 dark:hover:bg-slate-600/50"
                  }
                  border border-slate-100 dark:border-slate-600`}
    >
      <button
        onClick={handleToggle}
        className={`flex-shrink-0 w-6 h-6 rounded-full border-2 transition-all duration-200
                    flex items-center justify-center
                    ${
                      todo.completed
                        ? "bg-green-500 border-green-500 text-white"
                        : "border-slate-300 dark:border-slate-500 hover:border-green-400"
                    }`}
        aria-label={todo.completed ? "未完了にする" : "完了にする"}
      >
        {todo.completed && (
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
          </svg>
        )}
      </button>

      {isEditing ? (
        <input
          type="text"
          value={editTitle}
          onChange={(e) => setEditTitle(e.target.value)}
          onBlur={handleUpdate}
          onKeyDown={handleKeyDown}
          autoFocus
          className="flex-1 px-2 py-1 rounded-lg border border-blue-500 
                     bg-white dark:bg-slate-600 text-slate-800 dark:text-slate-100
                     focus:outline-none focus:ring-2 focus:ring-blue-500
                     text-sm sm:text-base"
        />
      ) : (
        <span
          onDoubleClick={() => setIsEditing(true)}
          className={`flex-1 text-sm sm:text-base cursor-pointer transition-all duration-200
                      ${
                        todo.completed
                          ? "text-slate-400 dark:text-slate-500 line-through"
                          : "text-slate-700 dark:text-slate-200"
                      }`}
        >
          {todo.title}
        </span>
      )}

      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
        <button
          onClick={() => setIsEditing(true)}
          className="p-2 text-slate-400 hover:text-blue-500 dark:hover:text-blue-400 
                     rounded-lg hover:bg-slate-100 dark:hover:bg-slate-600 transition-all duration-200"
          aria-label="編集"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
            />
          </svg>
        </button>
        <button
          onClick={handleDelete}
          className="p-2 text-slate-400 hover:text-red-500 dark:hover:text-red-400 
                     rounded-lg hover:bg-slate-100 dark:hover:bg-slate-600 transition-all duration-200"
          aria-label="削除"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
            />
          </svg>
        </button>
      </div>
    </li>
  );
}
