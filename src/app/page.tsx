import { getTodos } from "./actions";
import { TodoForm } from "@/components/TodoForm";
import { TodoList } from "@/components/TodoList";

export const dynamic = "force-dynamic";

export default async function Home() {
  const todos = await getTodos();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      <div className="container mx-auto px-4 py-8 sm:py-12 md:py-16 max-w-2xl">
        <header className="text-center mb-8 sm:mb-12">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-slate-800 dark:text-slate-100 mb-2">
            TODO App
          </h1>
          <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base">
            タスクを管理してより生産的に
          </p>
        </header>

        <main className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl p-4 sm:p-6 md:p-8">
          <TodoForm />
          
          <div className="mt-6 sm:mt-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg sm:text-xl font-semibold text-slate-700 dark:text-slate-200">
                タスク一覧
              </h2>
              <span className="text-sm text-slate-500 dark:text-slate-400">
                {todos.filter((t) => !t.completed).length} / {todos.length} 件
              </span>
            </div>
            
            <TodoList todos={todos} />
          </div>
        </main>

        <footer className="text-center mt-8 text-sm text-slate-500 dark:text-slate-400">
          <p>Built with Next.js & SQLite</p>
        </footer>
      </div>
    </div>
  );
}
