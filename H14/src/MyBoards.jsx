import { useState } from "react";

// СОСТОЯНИЕ (useState)
function MyBoards() {
  const [boards, setBoards] = useState([
    {
      id: 1,
      title: "Учебная доска",
      description: "Доска для заданий и конспектов по React",
      createdAt: "2025-03-15",
    },
    {
      id: 2,
      title: "Рабочая доска",
      description: "Список текущих рабочих задач",
      createdAt: "2025-03-11",
    },
    {
      id: 3,
      title: "Чтение",
      description: "Список книг и заметки по ним",
      createdAt: "2025-04-20",
    },
    {
      id: 4,
      title: "Тренировка",
      description: "Программы тренировок и прогресс",
      createdAt: "2025-04-25",
    },
  ]);

  // ДОБАВЛЕНИЕ НОВОЙ ДОСКИ
  const handleAddBoard = () => {
    const title = document.querySelector("#title").value;
    const description = document.querySelector("#description").value;
    const createdAt = document.querySelector("#createdAt").value;

    const newBoard = {
      id: Date.now(),
      title: title,
      description: description,
      createdAt: createdAt,
    };

    setBoards((prevBoards) => [...prevBoards, newBoard]);
    document.querySelector("#title").value = "";
    document.querySelector("#description").value = "";
    document.querySelector("#createdAt").value = "";
  };

  // УДАЛЕНИЕ ДОСКИ
  const handleDeleteBoard = (idDelete) => {
    setBoards(boards.filter((board) => board.id !== idDelete));
  };

  // ОТОБРАЖЕНИЕ ДАННЫХ
  return (
    <div>
      <h1>My Boards</h1>
      <input type="text" placeholder="Enter title" id="title" /> <br />
      <input type="text" placeholder="Enter description" id="description" />
      <br />
      <input type="date" placeholder="Enter createdAt" id="createdAt" /> <br />
      <button onClick={handleAddBoard}>Add Board</button>
      <ul>
        {boards.map((board) => (
          <li key={board.id}>
            <h2>{board.title}</h2>
            <p>{board.description}</p>
            <p>{board.createdAt}</p>
            <button onClick={() => handleDeleteBoard(board.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default MyBoards;
