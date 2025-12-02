async function fetchUserTodos() {
  const usersURL = "https://jsonplaceholder.typicode.com/users";
  const todosURL = "https://jsonplaceholder.typicode.com/todos";

  try {

    const [usersRes, todosRes] = await Promise.all([
      fetch(usersURL),
      fetch(todosURL)
    ]);

    const users = await usersRes.json();
    const todos = await todosRes.json();

    const combinedData = users.map(user => ({
      ...user, 
      todos: todos.filter(todo => todo.userId === user.id) 
    }));

    return combinedData;
  } catch (error) {
    console.error("Error fetching users or todos:", error);
    throw error;
  }
}


fetchUserTodos()
  .then(data => {
    console.log(JSON.stringify(data, null, 2));
  })
  .catch(err => {
    console.error("Failed:", err);
  });
