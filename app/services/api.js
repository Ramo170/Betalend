export async function getEmployees() {
  const responce = await fetch("http://localhost:3000/employees");

  if (!responce.ok) {
    throw new Error("Erro ao buscar funcionarios");
  }

  return responce.json();
}
