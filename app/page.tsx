"use client";
import { useEffect, useState } from "react";
import { getEmployees } from "./services/api";
import SearchInput from "./components/SerchInput";
import Table from "./components/Table";

export default function Home() {
  const [employees, setEmployees] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    getEmployees().then(setEmployees);
  }, []);

  return (
    <main>
      <header></header>
      <SearchInput search={search} setSearch={setSearch} />
      <Table employees={employees} search={search} />
    </main>
  );
}
