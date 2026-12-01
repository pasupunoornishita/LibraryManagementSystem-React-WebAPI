import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../../services/api";

function EditMember() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [member, setMember] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    membershipDate: "",
    isActive: true,
  });

  useEffect(() => {
    loadMember();
  }, []);

  const loadMember = async () => {
  try {
        const res = await api.get(`/Members/${id}`);

        setMember({
          fullName: res.data.fullName,
          email: res.data.email,
          phone: res.data.phone,
          address: res.data.address,
          membershipDate: res.data.membershipDate,
          isActive: Boolean(res.data.isActive)
        });

      } catch (err) {
        console.log(err);
      }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setMember({
      ...member,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const dto = {
      fullName: member.fullName,
      email: member.email,
      phone: member.phone,
      address: member.address,
      membershipDate: member.membershipDate,
      isActive: member.isActive,
    };

    await api.put(`/Members/${id}`, dto);

    navigate("/members");
  };

  return (
    <div className="container mt-4">
      <h2>Edit Member</h2>
      <button type="button" onClick={() => navigate("/Members")} style={{ marginBottom:"20px" }}>
        Back
      </button>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="fullName"
          className="form-control mb-2"
          value={member.fullName}
          onChange={handleChange}
        />

        <input
          type="email"
          name="email"
          className="form-control mb-2"
          value={member.email}
          onChange={handleChange}
        />

        <input
          type="text"
          name="phone"
          className="form-control mb-2"
          value={member.phone}
          onChange={handleChange}
        />

        <textarea
          name="address"
          className="form-control mb-2"
          value={member.address}
          onChange={handleChange}
        />

        <input
          type="date"
          name="membershipDate"
          className="form-control mb-2"
          value={member.membershipDate? member.membershipDate.split("T")[0] : ""}
          onChange={handleChange}
        />

        <div className="form-check mb-3">
          <input
            type="checkbox"
            className="form-check-input"
            id="isActive"
            name="isActive"
            checked={member.isActive}
            onChange={handleChange}
          />

          <label className="form-check-label" htmlFor="isActive">
            Active Member
          </label>
        </div>

        <button className="btn btn-primary">
          Update
        </button>
      </form>
    </div>
  );
}

export default EditMember;