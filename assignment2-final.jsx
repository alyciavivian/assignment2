// App.js
import { BrowserRouter, Routes, Route, Link, Outlet } from "react-router-dom";
import { useState } from "react";

// Fake data
let initialConditions = [
  { condition: "Flu", length: "1 week", comments: "Sinus headache, Cough" },
  { condition: "Gout", length: "3 years", comments: "Pain typically in toes" }
];
let initialPatients = [
  { name: "Darren", age: 40, comments: "Very handsome" },
  { name: "Scott", age: 50, comments: "Likes golf" }
];

// Layout with nav
function Layout() {
  return (
    <>
      <h1>Clinic Portal</h1>
      <nav>
        <Link to="/">Home</Link> |{" "}
        <Link to="/login">Login</Link> |{" "}
        <Link to="/patient">Patient</Link> |{" "}
        <Link to="/employee">Employee</Link>
      </nav>
      <hr />
      <Outlet />
    </>
  );
}

// Home (Registration Form)
function Home() {
  return (
    <>
      <h2>Patient Registration Form</h2>
      <form>
        <h3>Basic Information</h3>
        <input type="text" placeholder="First Name" required /><br />
        <input type="text" placeholder="Last Name" required /><br />
        <input type="text" placeholder="Address" required /><br />
        <input type="number" placeholder="Height (cm)" /><br />
        <input type="number" placeholder="Weight (kg)" /><br />

        <h3>Gender</h3>
        <label><input type="radio" name="gender" /> Female</label>
        <label><input type="radio" name="gender" /> Male</label>
        <label><input type="radio" name="gender" /> Other</label><br />

        <h3>Medical History</h3>
        <textarea placeholder="List past illnesses, surgeries, or conditions..."></textarea><br />

        <h3>Family Medical History</h3>
        <textarea placeholder="Include major illnesses among close relatives..."></textarea><br />

        <h3>Allergies</h3>
        <label><input type="checkbox" /> Peanuts</label>
        <label><input type="checkbox" /> Dairy</label>
        <label><input type="checkbox" /> Penicillin</label>
        <label><input type="checkbox" /> Other</label><br />

        <h3>Current Medications</h3>
        <input type="text" placeholder="Medication Name" /><br />
        <input type="text" placeholder="Dosage" /><br />
        <input type="text" placeholder="Duration" /><br />

        <h3>Insurance Provider</h3>
        <select>
          <option>-- Select Provider --</option>
          <option>Aetna</option>
          <option>Blue Cross</option>
          <option>Cigna</option>
          <option>United Healthcare</option>
        </select><br />

        <h3>Emergency Contact</h3>
        <input type="text" placeholder="Contact Name" /><br />
        <input type="tel" placeholder="Phone Number" /><br />

        <button type="submit">Submit Registration</button>
      </form>
    </>
  );
}

// Login Page
function Login() {
  const [user, setUser] = useState(null);

  return (
    <div>
      {user ? (
        <>
          <p>Logged in as: <b>{user}</b></p>
          <button onClick={() => setUser(null)}>Log out</button>
        </>
      ) : (
        <>
          <button onClick={() => setUser("patient")}>Log in as Patient</button>
          <button onClick={() => setUser("employee")}>Log in as Employee</button>
        </>
      )}
    </div>
  );
}

// Patient Page
function Patient() {
  const [list, setList] = useState(initialConditions);

  const addCondition = () => {
    const cond = document.getElementById("cond").value;
    const len = document.getElementById("len").value;
    const com = document.getElementById("com").value;
    if (cond && len && com) {
      setList([...list, { condition: cond, length: len, comments: com }]);
    }
  };

  const removeCondition = (i) => {
    setList(list.filter((_, idx) => idx !== i));
  };

  return (
    <>
      <h2>Your Medical Conditions</h2>
      <ul>
        {list.map((c, i) => (
          <li key={i}>
            <b>{c.condition}</b> - {c.length}<br />
            Comments: {c.comments}{" "}
            <button onClick={() => removeCondition(i)}>Remove</button>
          </li>
        ))}
      </ul>

      <h3>Add New Condition</h3>
      <input id="cond" placeholder="Condition" />
      <input id="len" placeholder="Length" />
      <input id="com" placeholder="Comments" />
      <button onClick={addCondition}>Add</button>
    </>
  );
}

// Employee Page
function Employee() {
  const [list, setList] = useState(initialPatients);
  const [editingIndex, setEditingIndex] = useState(null);

  const saveEdit = () => {
    const n = document.getElementById("name").value;
    const a = parseInt(document.getElementById("age").value);
    const c = document.getElementById("comments").value;
    const updated = [...list];
    updated[editingIndex] = { name: n, age: a, comments: c };
    setList(updated);
    setEditingIndex(null);
  };

  return (
    <>
      <h2>Patients</h2>
      <ul>
        {list.map((p, i) => (
          <li key={i}>
            <b>{p.name}</b> - Age: {p.age}<br />
            Comments: {p.comments}{" "}
            <button onClick={() => setEditingIndex(i)}>Edit</button>
          </li>
        ))}
      </ul>

      {editingIndex !== null && (
        <>
          <h3>Edit Patient</h3>
          <input id="name" defaultValue={list[editingIndex].name} />
          <input id="age" type="number" defaultValue={list[editingIndex].age} />
          <input id="comments" defaultValue={list[editingIndex].comments} />
          <button onClick={saveEdit}>Save</button>
        </>
      )}
    </>
  );
}

// Main App
export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="login" element={<Login />} />
          <Route path="patient" element={<Patient />} />
          <Route path="employee" element={<Employee />} />
        </Route>
        <Route path="*" element={<h1>Not Found</h1>} />
      </Routes>
    </BrowserRouter>
  );
}
