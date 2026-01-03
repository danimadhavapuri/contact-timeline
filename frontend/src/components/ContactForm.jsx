import { useEffect, useState } from "react";
import axios from "axios";

const API_URL = "http://localhost:5000/api/contacts";

export default function ContactForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [contacts, setContacts] = useState([]);
  const [selectedId, setSelectedId] = useState("");

  const selectedContact = contacts.find((c) => c._id === selectedId);

  // ✅ FORM VALIDATION
  const isFormValid =
    form.name.trim() !== "" &&
    form.phone.trim() !== "" &&
    /^\S+@\S+\.\S+$/.test(form.email);

  // ✅ LOAD CONTACTS (NEWEST FIRST = TIMELINE)
  const loadContacts = async () => {
    const res = await axios.get(API_URL);
    const sorted = res.data.sort(
      (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
    );
    setContacts(sorted);
  };

  useEffect(() => {
    loadContacts();
  }, []);

  const submit = async (e) => {
    e.preventDefault();
    if (!isFormValid) return;

    await axios.post(API_URL, form);
    setForm({ name: "", email: "", phone: "", message: "" });
    loadContacts();
  };

  return (
    <div className="w-full max-w-6xl bg-white rounded-2xl overflow-hidden grid grid-cols-1 md:grid-cols-2 shadow-xl">

      {/* LEFT PANEL */}
      <div className="bg-teal-700 text-white p-10 flex flex-col justify-between">

        {/* TOP CONTENT (UNCHANGED) */}
        <div>
          <h1 className="text-3xl font-bold mb-4">
            Let’s build something meaningful
          </h1>

          <p className="text-teal-100 mb-6">
            Add contacts and manage conversations using a clean,
            timeline-based experience.
          </p>

          <div className="space-y-4 text-sm">
            <div>
              <p className="font-semibold">Email</p>
              <p className="text-teal-200">support@contactflow.app</p>
            </div>

            <div>
              <p className="font-semibold">Phone</p>
              <p className="text-teal-200">+91 98765 43210</p>
            </div>

            <div>
              <p className="font-semibold">Location</p>
              <p className="text-teal-200">India</p>
            </div>
          </div>
        </div>

        {/* DROPDOWN + TIMELINE DETAILS */}
        <div className="mt-10 bg-white rounded-xl p-4 text-gray-800">
          <label className="block text-sm font-medium mb-2">
            View registrations (Newest first)
          </label>

          <select
            value={selectedId}
            onChange={(e) => setSelectedId(e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 mb-3"
          >
            <option value="">Select a contact</option>
            {contacts.map((c) => (
              <option key={c._id} value={c._id}>
                {c.name}
              </option>
            ))}
          </select>

          {selectedContact && (
            <div className="text-sm space-y-1">
              <p className="font-semibold">{selectedContact.name}</p>
              <p>{selectedContact.email}</p>
              <p>{selectedContact.phone}</p>

              {selectedContact.message && (
                <p className="italic text-gray-600">
                  “{selectedContact.message}”
                </p>
              )}

              {/* ✅ TIMELINE PROOF */}
              <p className="text-xs text-gray-500 mt-2">
                Submitted on{" "}
                <strong>
                  {new Date(selectedContact.createdAt).toLocaleString()}
                </strong>
              </p>
            </div>
          )}
        </div>

        <p className="text-xs text-teal-200 mt-6">
          MERN Stack • Tailwind CSS
        </p>
      </div>

      {/* RIGHT PANEL – FORM */}
      <form onSubmit={submit} className="p-10 space-y-5 bg-gray-50">
        <h2 className="text-2xl font-semibold text-gray-900">
          Contact Form
        </h2>

        <input
          className="w-full rounded-lg border border-gray-300 px-4 py-3"
          placeholder="Full Name"
          required
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />

        <input
          className="w-full rounded-lg border border-gray-300 px-4 py-3"
          placeholder="Email Address"
          required
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />

        <input
          className="w-full rounded-lg border border-gray-300 px-4 py-3"
          placeholder="Phone Number"
          required
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
        />

        <textarea
          rows="4"
          className="w-full rounded-lg border border-gray-300 px-4 py-3"
          placeholder="Message (optional)"
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
        />

        {/* SUBMIT DISABLED IF INVALID */}
        <button
          type="submit"
          disabled={!isFormValid}
          className={`w-full py-3 rounded-lg font-semibold transition
            ${
              isFormValid
                ? "bg-teal-700 text-white hover:bg-teal-800"
                : "bg-gray-300 text-gray-500 cursor-not-allowed"
            }
          `}
        >
          Save Contact
        </button>
      </form>
    </div>
  );
}
