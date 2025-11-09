import { useOptimistic, useState } from "react";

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
  const [optimisticTodolist, addOptimisticTodolist] = useOptimistic<Todo[], Todo>(
    todolist,
    (state, action) => {
      // まだ非楽観的状態に含まれていないもののみ追加する
      if (state.filter(todo => todo.id === action.id).length === 0) {
        return [...state, action];
      }
      return state;
    }
  );

  // フォームのサブミット時処理
  const formAction = async (formData: FormData) => {
    const todo = {
      id: crypto.randomUUID(),
      content: String(formData.get('content')),
    };

    // 楽観的更新
    addOptimisticTodolist(todo);
    
    // サーバーに送信し、確定後に状態を更新
    const addedTodo = await addTodo(todo);
    setTodolist(todolist => [...todolist, addedTodo]);
  }

  return (
    <div>
      <ul>
        {optimisticTodolist.map(todo => {
          const isPending = todolist.filter(actualTodo => actualTodo.id === todo.id).length === 0;
          return (
            <li key={todo.id}>{todo.content} {isPending && '（更新中）'}</li>
          )
        })}
      </ul>
      <form action={formAction}>
        <input type="text" name="content" />
        <button type="submit">submit</button>
      </form>
    </div>
  )
}