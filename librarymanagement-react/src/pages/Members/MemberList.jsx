import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";
import { Link } from "react-router-dom";

function MemberList() {
  const navigate = useNavigate();
  const [members, setMembers] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    loadMembers();
  }, []);

  const loadMembers = async () => {
  try {
        const res = await api.get("/Members");
        const members = res.data.map((m) => ({
          memberId: m.memberId,
          fullName: m.fullName,
          email: m.email,
          phone: m.phone,
          address: m.address,
          membershipDate: m.membershipDate,
          isActive: Boolean(m.isActive)
        }));
      
        setMembers(members);
    } catch (err) {
      console.log(err);
    }
  };

  const deleteMember = async (id) => {
    if (window.confirm("Are you sure you want to delete this member?")) {
      await api.delete(`/Members/${id}`);
      loadMembers();
    }
  };

  const filteredMembers = members.filter(
    (m) =>
      m.fullName.toLowerCase().includes(search.toLowerCase()) ||
      m.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between mb-3">
        <button className="btn btn-secondary mb-3" onClick={() => navigate("/Dashboard")}>
          ← Back
        </button>
        <h2>Members</h2>
        <Link to="/members/add" className="btn btn-primary">
          Add Member
        </Link>
      </div>

      <input
        type="text"
        className="form-control mb-3"
        placeholder="Search Member..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <table className="table table-bordered table-striped">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Membership Date</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {filteredMembers.map((member) => (
            <tr key={member.memberId}>
              <td>{member.memberId}</td>
              <td>{member.fullName}</td>
              <td>{member.email}</td>
              <td>{member.phone}</td>

              <td>
                {new Date(member.membershipDate).toLocaleDateString()}
              </td>

              <td>
                <span
                  className={`badge ${
                    member.isActive ? "bg-success" : "bg-danger"
                  }`}
                >
                  {member.isActive ? "Active" : "Inactive"}
                </span>
              </td>

              <td>
                <Link
                  to={`/members/edit/${member.memberId}`}
                  className="btn btn-warning btn-sm me-2"
                >
                  Edit
                </Link>

                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => deleteMember(member.memberId)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default MemberList;