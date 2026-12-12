import { useEffect, useRef, useState } from "react";
import { toast } from "react-toastify";
import Nav from "../components/Nav";
import { useAuth } from "../context/auth";
import "./ProfilePage.css";

const ProfilePage = () => {
  const {
    user,
    getProfile,
    updateProfile,
    updateProfileImage,
  } = useAuth();
  const [fullname, setFullname] = useState("");
  const [firstname, setFirstname] = useState("");
  const [lastname, setLastname] = useState("");
  const [bio, setBio] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [preview, setPreview] = useState("");
  const [selectedFile, setSelectedFile] = useState(null);
  const fileInputRef = useRef(null);
  const getProfileRef = useRef(getProfile);

  useEffect(() => {
    let active = true;
    const loadProfile = async () => {
      const result = await getProfileRef.current();
      if (!active) return;
      if (!result.success) {
        toast.error(result.message);
        setLoading(false);
        return;
      }
      setFirstname(result.user?.firstname || "");
      setLastname(result.user?.lastname || "");
      setBio(result.user?.bio || "");
      setFullname(
        result.fullname ||
          `${result.user?.firstname || ""} ${result.user?.lastname || ""}`.trim(),
      );
      setLoading(false);
    };
    loadProfile();
    return () => {
      active = false;
    };
  }, []);

  const handleFileChange = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!["image/jpeg", "image/png"].includes(file.type)) {
      toast.error("Please select a JPG or PNG image.");
      event.target.value = "";
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      toast.error("The profile image must be 5 MB or smaller.");
      event.target.value = "";
      return;
    }

    setSelectedFile(file);
    setPreview(URL.createObjectURL(file));
  };

  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview);
    };
  }, [preview]);

  const handleProfileSave = async (event) => {
    event.preventDefault();
    setSaving(true);
    const result = await updateProfile({
      firstname: firstname.trim(),
      lastname: lastname.trim(),
      bio: bio.trim(),
    });
    setSaving(false);
    if (result.success) {
      setFullname(`${result.user?.firstname || ""} ${result.user?.lastname || ""}`.trim());
      toast.success("Profile updated successfully.");
    } else {
      toast.error(result.message);
    }
  };

  const handleImageUpload = async () => {
    if (!selectedFile) return;
    setUploading(true);
    const result = await updateProfileImage(selectedFile);
    setUploading(false);
    if (result.success) {
      setPreview("");
      setSelectedFile(null);
      if (fileInputRef.current) fileInputRef.current.value = "";
      toast.success("Profile image updated.");
    } else {
      toast.error(result.message);
    }
  };

  if (loading) {
    return (
      <>
        <Nav />
        <main className="profile-page"><p className="profile-status">Loading profile...</p></main>
      </>
    );
  }

  return (
    <>
      <Nav />
      <main className="profile-page">
        <section className="profile-card" aria-labelledby="profile-title">
          <div className="profile-header">
            <img
              className="profile-avatar"
              src={preview || user?.profile_image || "/default-profile.svg"}
              alt={fullname ? `${fullname}'s profile` : "Profile"}
              onError={(event) => {
                event.currentTarget.src = "/default-profile.svg";
              }}
            />
            <div>
              <p className="signup-eyebrow">MY PROFILE</p>
              <h1 id="profile-title">{fullname || "User profile"}</h1>
              <p>{user?.email}</p>
            </div>
          </div>

          <div className="profile-upload">
            <input
              ref={fileInputRef}
              id="profile-image"
              type="file"
              accept="image/jpeg,image/png"
              onChange={handleFileChange}
            />
            <button
              className="profile-secondary-button"
              type="button"
              onClick={() => fileInputRef.current?.click()}
              disabled={uploading}
            >
              Choose image
            </button>
            {selectedFile && (
              <button
                className="profile-primary-button"
                type="button"
                onClick={handleImageUpload}
                disabled={uploading}
              >
                {uploading ? "Uploading..." : "Upload image"}
              </button>
            )}
            <small>JPG or PNG, maximum 5 MB</small>
          </div>

          <form className="profile-form" onSubmit={handleProfileSave}>
            <div className="profile-name-fields">
              <div className="form-field">
                <label htmlFor="firstname">First name</label>
                <input
                  id="firstname"
                  value={firstname}
                  onChange={(event) => setFirstname(event.target.value)}
                  required
                />
              </div>
              <div className="form-field">
                <label htmlFor="lastname">Last name</label>
                <input
                  id="lastname"
                  value={lastname}
                  onChange={(event) => setLastname(event.target.value)}
                  required
                />
              </div>
            </div>
            <div className="form-field">
              <label htmlFor="email">Email address</label>
              <input id="email" value={user?.email || ""} readOnly />
            </div>
            <div className="form-field">
              <label htmlFor="bio">Biography</label>
              <textarea
                id="bio"
                value={bio}
                onChange={(event) => setBio(event.target.value)}
                rows={4}
              />
            </div>
            <button className="profile-primary-button" type="submit" disabled={saving}>
              {saving ? "Saving..." : "Save profile"}
            </button>
          </form>
        </section>
      </main>
    </>
  );
};

export default ProfilePage;
