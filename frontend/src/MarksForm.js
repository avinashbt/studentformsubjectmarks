import { useState } from "react";
import axios from "axios";
// import "./MarksForm.css";

function MarksForm() {
  const [form, setForm] = useState({
    student_name: "",
    maths: "",
    science: "",
    english: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    await axios.post("http://localhost:5000/add-marks", {
      student_name: form.student_name,
      maths: Number(form.maths),
      science: Number(form.science),
      english: Number(form.english)
    });

    alert("✅ Marks Saved Successfully!");
    setForm({ student_name: "", maths: "", science: "", english: "" });
  };

  return (
    <div className="form-container">
      <form className="marks-form" onSubmit={handleSubmit}>
        <h2>📘 Student Marks</h2>

        <div className="form-group">
          <label>Student Name</label>
          <input
            name="student_name"
            value={form.student_name}
            placeholder="Enter student name"
            onChange={handleChange}
            required
          />
        </div>

        <div className="grid">
          <div className="form-group">
            <label>Maths</label>
            <input
              name="maths"
              type="number"
              value={form.maths}
              placeholder="0 - 100"
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Science</label>
            <input
              name="science"
              type="number"
              value={form.science}
              placeholder="0 - 100"
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>English</label>
            <input
              name="english"
              type="number"
              value={form.english}
              placeholder="0 - 100"
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <button type="submit">Save Marks</button>
      </form>
    </div>
  );
}

export default MarksForm;
