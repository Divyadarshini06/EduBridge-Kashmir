import React, { useState, useEffect } from "react";
import "./Profile.css";

function Profile() {
  const [profile, setProfile] = useState({
    username: "",
    email: "",
    qualification: "",
    institution: "",
    percentage: "",
  });
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    fetch("/api/profile", {
      credentials: 'include',
    })
      .then((res) => res.json())
      .then((data) => {
        setProfile({
          username: data.username || "",
          email: data.email || "",
          qualification: data.qualification || "",
          institution: data.institution || "",
          percentage: data.percentage || "",
        });
      });
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProfile({ ...profile, [name]: value });
  };

  const handleSave = async () => {
    await fetch("/api/profile", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      credentials: 'include',
      body: JSON.stringify(profile),
    });
    setIsEditing(false);
  };

  return (
    <div className="profile-page">
      <div className="profile-header">
        <h2>{profile.username}</h2>
        <p>{profile.email}</p>
        <button onClick={() => {
          if (isEditing) handleSave();
          else setIsEditing(true);
        }}>
          {isEditing ? "Save" : "Edit"}
        </button>
      </div>

      <div className="profile-form">
        <label>Qualification:</label>
        <input name="qualification" value={profile.qualification} disabled={!isEditing} onChange={handleChange} />

        <label>Institution:</label>
        <input name="institution" value={profile.institution} disabled={!isEditing} onChange={handleChange} />

        <label>Percentage:</label>
        <input name="percentage" value={profile.percentage} disabled={!isEditing} onChange={handleChange} />
      </div>
    </div>
  );
}

export default Profile;
