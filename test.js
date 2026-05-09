const { addTodo, listTodos } = require("./index");

addTodo("Test todo");

const todos = listTodos();

if (todos.length !== 1) {
  throw new Error("Expected one todo");
}

if (todos[0].text !== "Test todo") {
  throw new Error("Todo text does not match");
}

console.log("All tests passed");