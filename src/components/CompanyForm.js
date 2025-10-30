
import React, { useState, useEffect } from "react";

function CompanyForm({ onSave, editingCompany }) {
  const [form, setForm] = useState({
    companyname: "",
    location: "",
    industry: "",
  });

  useEffect(() => {
    if (editingCompany) {
      // copy relevant fields only
      setForm({
        companyname: editingCompany.companyname || "",
        location: editingCompany.location || "",
        industry: editingCompany.industry || "",
      });
    }
  }, [editingCompany]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(form);
    setForm({ companyname: "", location: "", industry: "" });
  };

  return (
    <form className="company-form" onSubmit={handleSubmit}>
      <h3>{editingCompany ? "Update Company" : "Register Company"}</h3>
      <input
        name="companyname"
        placeholder="Company Name"
        value={form.companyname}
        onChange={handleChange}
        required
      />
      <input
        name="location"
        placeholder="Location"
        value={form.location}
        onChange={handleChange}
        required
      />
      <input
        name="industry"
        placeholder="Industry"
        value={form.industry}
        onChange={handleChange}
        required
      />
      <button type="submit">
        {editingCompany ? "Update" : "Register"}
      </button>
    </form>
  );
}

export default CompanyForm;
