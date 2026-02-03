import { useState } from "react";

const BASE_URL = "http://localhost:8080";

export default function App() {
  const [createForm, setCreateForm] = useState({
    name: "",
    sex: "",
    birthday: "",
    phoneNumber: "",
    email: "",
  });

  const [updateForm, setUpdateForm] = useState({
    phoneNumber: "",
    email: "",
  });

  const [searchPhone, setSearchPhone] = useState("");
  const [result, setResult] = useState("");

  const onChange = (setter) => (e) =>
    setter((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  /* 유저 생성 */
  const createUser = async () => {
    try {
      const res = await fetch(`${BASE_URL}/user`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(createForm),
      });
      setResult(`createUser 결과: ${await res.text()}`);
    } catch (e) {
      setResult(`에러: ${e}`);
    }
  };

  /* 유저 조회 */
  const getUserId = async () => {
    try {
      const res = await fetch(`${BASE_URL}/user/${searchPhone}`);
      setResult(`getUserId 결과: ${await res.text()}`);
    } catch (e) {
      setResult(`에러: ${e}`);
    }
  };

  /* 유저 수정 */
  const updateUser = async () => {
    try {
      const res = await fetch(`${BASE_URL}/user`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updateForm),
      });
      setResult(`updateUser 결과: ${await res.text()}`);
    } catch (e) {
      setResult(`에러: ${e}`);
    }
  };

  return (
    <div style={{ maxWidth: 800, margin: "40px auto", fontFamily: "system-ui" }}>
      <h1>User API Front</h1>

      {/* CREATE */}
      <section>
        <h2>유저 생성</h2>
        <input name="name" placeholder="name" onChange={onChange(setCreateForm)} />
        <input name="sex" placeholder="sex" onChange={onChange(setCreateForm)} />
        <input
          name="birthday"
          type="date"
          onChange={onChange(setCreateForm)}
        />
        <input
          name="phoneNumber"
          placeholder="phoneNumber"
          onChange={onChange(setCreateForm)}
        />
        <input
          name="email"
          placeholder="email"
          onChange={onChange(setCreateForm)}
        />
        <button onClick={createUser}>CREATE</button>
      </section>

      <hr />

      {/* READ */}
      <section>
        <h2>유저 조회</h2>
        <input
          placeholder="phoneNumber"
          value={searchPhone}
          onChange={(e) => setSearchPhone(e.target.value)}
        />
        <button onClick={getUserId}>GET</button>
      </section>

      <hr />

      {/* UPDATE */}
      <section>
        <h2>유저 수정</h2>
        <input
          name="phoneNumber"
          placeholder="phoneNumber"
          onChange={onChange(setUpdateForm)}
        />
        <input
          name="email"
          placeholder="new email"
          onChange={onChange(setUpdateForm)}
        />
        <button onClick={updateUser}>UPDATE</button>
      </section>

      <hr />

      {/* RESULT */}
      <section>
        <h2>결과</h2>
        <pre>{result}</pre>
      </section>
    </div>
  );
}
