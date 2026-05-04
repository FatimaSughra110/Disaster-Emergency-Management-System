import { useState } from "react";

const PALETTE = {
  cream: "#F2EFE7",
  seafoam: "#9ACBD0",
  teal: "#48A6A7",
  navy: "#2973B2",
};

// ===== INITIAL DATA =====
const initialIncidents = [
  { id: 1, type: "Flash Flood", severity: "critical", location: "North District", time: "08:14", resources: 3, volunteers: 12, status: "active" },
  { id: 2, type: "Structure Fire", severity: "high", location: "Central Zone", time: "09:32", resources: 7, volunteers: 8, status: "active" },
];

const initialVolunteers = [
  { id: 1, name: "Dr. Ayesha Khan", skills: "Medical, Triage", location: "2.1 km", status: "available" },
  { id: 2, name: "Tariq Hassan", skills: "Search & Rescue", location: "0.8 km", status: "deployed" },
];

const initialResources = [
  { id: 1, name: "Medical Kits", current: 12, max: 50, unit: "units" },
  { id: 2, name: "Water Supply", current: 8, max: 100, unit: "kL" },
];

// ===== SIMPLE INPUT COMPONENT =====
function Input({ label, value, onChange }) {
  return (
    <div style={{ marginBottom: 10 }}>
      <div style={{ fontSize: 12, color: "#666" }}>{label}</div>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        style={{ padding: 8, borderRadius: 8, border: "1px solid #ddd", width: "100%" }}
      />
    </div>
  );
}

function Section({ title, children }) {
  return (
    <div style={{ background: "white", padding: 16, borderRadius: 12, marginBottom: 20 }}>
      <h3 style={{ marginBottom: 12, color: PALETTE.navy }}>{title}</h3>
      {children}
    </div>
  );
}

export default function DEMSAdmin() {
  const [tab, setTab] = useState("admin");

  // ===== STATE =====
  const [incidents, setIncidents] = useState(initialIncidents);
  const [volunteers, setVolunteers] = useState(initialVolunteers);
  const [resources, setResources] = useState(initialResources);

  // ===== FORMS =====
  const [vForm, setVForm] = useState({ name: "", skills: "", location: "", status: "available" });
  const [rForm, setRForm] = useState({ name: "", current: "", max: "", unit: "" });
  const [iForm, setIForm] = useState({ type: "", severity: "", location: "", time: "", status: "active" });

  // ===== CRUD HELPERS =====

  // Volunteers
  const addVolunteer = () => {
    setVolunteers([...volunteers, { id: Date.now(), ...vForm }]);
    setVForm({ name: "", skills: "", location: "", status: "available" });
  };

  const deleteVolunteer = (id) => setVolunteers(volunteers.filter(v => v.id !== id));

  // Resources
  const addResource = () => {
    setResources([...resources, { id: Date.now(), ...rForm, current: Number(rForm.current), max: Number(rForm.max) }]);
    setRForm({ name: "", current: "", max: "", unit: "" });
  };

  const deleteResource = (id) => setResources(resources.filter(r => r.id !== id));

  // Incidents
  const addIncident = () => {
    setIncidents([...incidents, { id: Date.now(), ...iForm }]);
    setIForm({ type: "", severity: "", location: "", time: "", status: "active" });
  };

  const deleteIncident = (id) => setIncidents(incidents.filter(i => i.id !== id));

  return (
    <div style={{ fontFamily: "sans-serif", background: PALETTE.cream, minHeight: "100vh", padding: 20 }}>

      {/* NAV */}
      <div style={{ display: "flex", gap: 10, marginBottom: 20 }}>
        {[
          { id: "admin", label: "Admin Portal" },
          { id: "incidents", label: "Incidents" },
          { id: "volunteers", label: "Volunteers" },
          { id: "resources", label: "Resources" },
        ].map(t => (
          <button key={t.id} onClick={() => setTab(t.id)} style={{
            padding: "10px 14px",
            borderRadius: 8,
            border: "none",
            background: tab === t.id ? PALETTE.navy : "#ddd",
            color: tab === t.id ? "white" : "black",
            cursor: "pointer"
          }}>
            {t.label}
          </button>
        ))}
      </div>

      {/* ADMIN DASHBOARD */}
      {tab === "admin" && (
        <div>

          <Section title="Add Volunteer">
            <Input label="Name" value={vForm.name} onChange={v => setVForm({ ...vForm, name: v })} />
            <Input label="Skills" value={vForm.skills} onChange={v => setVForm({ ...vForm, skills: v })} />
            <Input label="Location" value={vForm.location} onChange={v => setVForm({ ...vForm, location: v })} />
            <button onClick={addVolunteer}>Add Volunteer</button>
          </Section>

          <Section title="Add Resource">
            <Input label="Name" value={rForm.name} onChange={v => setRForm({ ...rForm, name: v })} />
            <Input label="Current" value={rForm.current} onChange={v => setRForm({ ...rForm, current: v })} />
            <Input label="Max" value={rForm.max} onChange={v => setRForm({ ...rForm, max: v })} />
            <Input label="Unit" value={rForm.unit} onChange={v => setRForm({ ...rForm, unit: v })} />
            <button onClick={addResource}>Add Resource</button>
          </Section>

          <Section title="Add Incident">
            <Input label="Type" value={iForm.type} onChange={v => setIForm({ ...iForm, type: v })} />
            <Input label="Severity" value={iForm.severity} onChange={v => setIForm({ ...iForm, severity: v })} />
            <Input label="Location" value={iForm.location} onChange={v => setIForm({ ...iForm, location: v })} />
            <Input label="Time" value={iForm.time} onChange={v => setIForm({ ...iForm, time: v })} />
            <button onClick={addIncident}>Add Incident</button>
          </Section>

        </div>
      )}

      {/* INCIDENTS */}
      {tab === "incidents" && (
        <Section title="Incident Records">
          {incidents.map(i => (
            <div key={i.id} style={{ display: "flex", justifyContent: "space-between", padding: 10, borderBottom: "1px solid #eee" }}>
              <span>{i.type} - {i.location}</span>
              <button onClick={() => deleteIncident(i.id)}>Delete</button>
            </div>
          ))}
        </Section>
      )}

      {/* VOLUNTEERS */}
      {tab === "volunteers" && (
        <Section title="Volunteer Records">
          {volunteers.map(v => (
            <div key={v.id} style={{ display: "flex", justifyContent: "space-between", padding: 10, borderBottom: "1px solid #eee" }}>
              <span>{v.name} - {v.skills}</span>
              <button onClick={() => deleteVolunteer(v.id)}>Delete</button>
            </div>
          ))}
        </Section>
      )}

      {/* RESOURCES */}
      {tab === "resources" && (
        <Section title="Resource Records">
          {resources.map(r => (
            <div key={r.id} style={{ display: "flex", justifyContent: "space-between", padding: 10, borderBottom: "1px solid #eee" }}>
              <span>{r.name} ({r.current}/{r.max} {r.unit})</span>
              <button onClick={() => deleteResource(r.id)}>Delete</button>
            </div>
          ))}
        </Section>
      )}

    </div>
  );
}
