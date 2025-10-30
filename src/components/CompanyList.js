
import React, { useEffect, useState } from "react";
import {
  getAllCompanies,
  getCompanyByName,
  getCompanyByLocation,
  getCompanyByIndustry,
  getCompanyByNameAndLocation,
  registerCompany,
  updateCompany,
  deleteCompany,
} from "../api";
import CompanyForm from "./CompanyForm";

function CompanyList() {
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [editingCompany, setEditingCompany] = useState(null);
  const [filter, setFilter] = useState({ name: "", location: "", industry: "" });
  const [error, setError] = useState("");

  const loadCompanies = async () => {
    setLoading(true);
    setError("");
    try {
      const data = await getAllCompanies();
      setCompanies(data);
    } catch (e) {
      setCompanies([]);
      setError(e.message); // show backend custom message or generic
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCompanies();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSave = async (company) => {
    setLoading(true);
    setError("");
    try {
      if (editingCompany) {
        await updateCompany(editingCompany.id, company);
        setEditingCompany(null);
      } else {
        await registerCompany(company);
      }
      await loadCompanies();
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (companyname, location) => {
    if (!window.confirm("Are you sure you want to delete this company?")) return;
    setLoading(true);
    setError("");
    try {
      await deleteCompany(companyname, location);
      await loadCompanies();
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  const handleFilter = async () => {
    setLoading(true);
    setError("");
    try {
      if (filter.name && filter.location) {
        const data = await getCompanyByNameAndLocation(filter.name, filter.location);
        setCompanies(data);
      } else if (filter.name) {
        const data = await getCompanyByName(filter.name);
        setCompanies(data);
      } else if (filter.location) {
        const data = await getCompanyByLocation(filter.location);
        setCompanies(data);
      } else if (filter.industry) {
        const data = await getCompanyByIndustry(filter.industry);
        setCompanies(data);
      } else {
        await loadCompanies();
      }
    } catch (e) {
      setCompanies([]);
      setError(e.message); // display custom exception message
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="company-container">
      <h1>Companies Directory</h1>

      <div className="filter-bar">
        <input
          placeholder="Filter by Name"
          value={filter.name}
          onChange={(e) => setFilter({ ...filter, name: e.target.value })}
        />
        <input
          placeholder="Filter by Location"
          value={filter.location}
          onChange={(e) => setFilter({ ...filter, location: e.target.value })}
        />
        <input
          placeholder="Filter by Industry"
          value={filter.industry}
          onChange={(e) => setFilter({ ...filter, industry: e.target.value })}
        />
        <button onClick={handleFilter}>Apply Filters</button>
        <button
          onClick={() => {
            setFilter({ name: "", location: "", industry: "" });
            loadCompanies();
          }}
        >
          Reset
        </button>
      </div>

      <CompanyForm onSave={handleSave} editingCompany={editingCompany} />

      {/* Error message (shows custom exception message) */}
      {error && (
        <div
          style={{
            backgroundColor: "#ffe5e5",
            color: "#cc0000",
            padding: "10px",
            borderRadius: "6px",
            marginBottom: "10px",
            border: "1px solid #ffb3b3",
          }}
        >
          ⚠️ {error}
        </div>
      )}

      {loading ? (
        <p>Loading...</p>
      ) : (
        <table className="company-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Company Name</th>
              <th>Location</th>
              <th>Industry</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {companies.length > 0 ? (
              companies.map((c) => (
                <tr key={c.id}>
                  <td>{c.id}</td>
                  <td>{c.companyname}</td>
                  <td>{c.location}</td>
                  <td>{c.industry}</td>
                  <td>
                    <button onClick={() => setEditingCompany(c)}>Edit</button>
                    <button onClick={() => handleDelete(c.companyname, c.location)}>Delete</button>
                  </td>
                </tr>
              ))
            ) : (
              !error && (
                <tr>
                  <td colSpan="5" style={{ textAlign: "center", padding: "10px" }}>
                    No Companies Found
                  </td>
                </tr>
              )
            )}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default CompanyList;
