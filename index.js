const todos = [];

function addTodo(text) {
  todos.push({ text, done: false });
  return todos;
}

function listTodos() {
  return todos;
}

module.exports = {
  addTodo,
  listTodos
};

if (require.main === module) {
  addTodo("Learn pull requests");
  console.log(listTodos());
}