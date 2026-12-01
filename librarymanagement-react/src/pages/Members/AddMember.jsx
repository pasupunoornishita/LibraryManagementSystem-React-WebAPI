import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";

function AddMember() {
  const navigate = useNavigate();

  const [member, setMember] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    membershipDate: "",
    isActive: true,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setMember({
      ...member,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    await api.post("/Members", member);

    navigate("/members");
  };

  return (
    <div className="container mt-4">
      <h2>Add Member</h2>
      <button type="button" onClick={() => navigate("/Members")} style={{ marginBottom:"20px" }}>
        Back
      </button>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="fullName"
          placeholder="Full Name"
          className="form-control mb-2"
          onChange={handleChange}
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          className="form-control mb-2"
          onChange={handleChange}
        />

        <input
          type="text"
          name="phone"
          placeholder="Phone"
          className="form-control mb-2"
          onChange={handleChange}
        />

        <textarea
          name="address"
          placeholder="Address"
          className="form-control mb-2"
          onChange={handleChange}
        />

        <input
          type="date"
          name="membershipDate"
          className="form-control mb-2"
          onChange={handleChange}
        />

        <div className="form-check mb-3">
          <input
            type="checkbox"
            className="form-check-input"
            name="isActive"
            checked={member.isActive}
            onChange={handleChange}
          />

          <label className="form-check-label">
            Active Member
          </label>
        </div>

        <button className="btn btn-success">
          Save
        </button>
      </form>
    </div>
  );
}

export default AddMember;