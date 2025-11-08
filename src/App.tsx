import { useState } from "react";

type Todo = {
  id: string;
  content: string;
};

// サーバー側の処理、Promise + setTimeoutでシミュレート
async function addTodo(todo: Todo) {
  await new Promise(resolve => setTimeout(resolve, 1000));
  return todo;
}

export default function App() {
  const [todolist, setTodolist] = useState<Todo[]>([]);

  // フォームのサブミット時処理
  const formAction = async (formData: FormData) => {
    const todo = {
      id: crypto.randomUUID(),
      content: String(formData.get('content')),
    };
    
    // サーバーに送信し、確定後に状態を更新
    const addedTodo = await addTodo(todo);
    setTodolist(todolist => [...todolist, addedTodo]);
  }

  return (
    <div>
      <ul>
        {todolist.map(todo => (
          <li key={todo.id}>{todo.content}</li>
        ))}
      </ul>
      <form action={formAction}>
        <input type="text" name="content" />
        <button type="submit">submit</button>
      </form>
    </div>
  )
}