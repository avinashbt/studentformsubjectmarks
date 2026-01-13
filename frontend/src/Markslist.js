import { useEffect, useState } from "react";
import axios from "axios";

function MarksList() {
  const [marks, setMarks] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/marks")
      .then(res => setMarks(res.data));
  }, []);

  return (
    <table border="1">
      <thead>
        <tr>
          <th>Name</th>
          <th>Maths</th>
          <th>Science</th>
          <th>English</th>
          <th>Total</th>
          <th>%</th>
        </tr>
      </thead>
      <tbody>
        {marks.map(m => (
          <tr key={m.id}>
            <td>{m.student_name}</td>
            <td>{m.maths}</td>
            <td>{m.science}</td>
            <td>{m.english}</td>
            <td>{m.total}</td>
            <td>{m.percentage}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default MarksList;
