/*import api from "../../api";

export default function UserDashboard() {
  const userId = localStorage.getItem("userId");

  const doNormal = async () => {
    await api.post("/activity/log", {
      userId,
      action: "Viewed normal document",
      isRestricted: false
    });
    alert("Normal activity logged");
  };

  const doRestricted = async () => {
    await api.post("/activity/log", {
      userId,
      action: "Accessed restricted file",
      isRestricted: true
    });
    alert("Restricted activity logged");
  };

  return (
    <div>
      <h1>User Dashboard</h1>

      <p>Simulate your actions:</p>

      <button onClick={doNormal}>
        ✅ Do Normal Action
      </button>

      <br /><br />

      <button onClick={doRestricted}>
        🚨 Do Restricted Action
      </button>
    </div>
  );
}
*/


/*
import { useState } from "react";
import api from "../../api";

export default function UserDashboard() {
  const [message, setMessage] = useState("");
  const userId = localStorage.getItem("userId");

  const sendMessage = async () => {
    if (!message.trim()) return alert("Enter message");

    await api.post("/activity/log", {
      userId,
      message
    });

    alert("✅ Message sent successfully");
    setMessage("");
  };

  return (
    <div>
      <h1>User Dashboard</h1>

      <textarea
        rows="4"
        placeholder="Type your message..."
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />

      <br /><br />

      <button onClick={sendMessage}>
        📩 Send Message
      </button>
    </div>
  );
}
*/ 

// import { useState } from "react";
// import api from "../../api";

// export default function UserDashboard() {
//   const [message, setMessage] = useState("");
//   const [loading, setLoading] = useState(false);

//   const userId = localStorage.getItem("userId");
//   const userName = localStorage.getItem("name"); // stored at login

//   const sendMessage = async () => {
//     if (!message.trim()) {
//       alert("Please enter a message");
//       return;
//     }

//     try {
//       setLoading(true);

//       await api.post("/activity/message", {
//         userId,
//         userName,
//         message
//       });

//       alert("✅ Message sent successfully");

//       setMessage(""); // clear input
//     } catch (err) {
//       console.error(err);
//       alert("❌ Failed to send message");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div>
//       <h1 className="page-title">User Dashboard</h1>

//       <div className="card">
//         <h2 className="section-title">Send Message to Admin</h2>

//         <textarea
//           className="input"
//           style={{ width: "100%", height: 120 }}
//           placeholder="Type your message here..."
//           value={message}
//           onChange={(e) => setMessage(e.target.value)}
//         />

//         <div style={{ marginTop: 14 }}>
//           <button
//             className="btn"
//             onClick={sendMessage}
//             disabled={loading}
//           >
//             {loading ? "Sending..." : "📩 Send Message"}
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }



// import { useEffect, useState } from "react";
// import api from "../../api";

// export default function UserDashboard() {
//   const [message, setMessage] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [warning, setWarning] = useState(null);

//   const userId = localStorage.getItem("userId");
//   const userName = localStorage.getItem("name");

//   useEffect(() => {
//     loadWarning();
//   }, []);

//   /* ================= LOAD WARNING ================= */
//   const loadWarning = async () => {
//     try {
//       const res = await api.get(`/activity/warnings/${userId}`);
//       setWarning(res.data);
//     } catch {
//       console.log("No warnings found");
//     }
//   };

//   /* ================= SEND MESSAGE ================= */
//   const sendMessage = async () => {
//     if (!message.trim()) {
//       alert("Please enter a message");
//       return;
//     }

//     try {
//       setLoading(true);

//       await api.post("/activity/message", {
//         userId,
//         userName,
//         message
//       });

//       alert("✅ Message sent successfully");
//       setMessage("");
//       loadWarning();
//     } catch (err) {
//       alert(err.response?.data?.message || "❌ Failed to send message");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div>
//       <h1 className="page-title">User Dashboard</h1>

//       {/* ================= WARNING CARD ================= */}
//       {warning && warning.warnings > 0 && (
//         <div className="card" style={{ border: "1px solid #dc2626" }}>
//           <div
//             className="section-title"
//             style={{ color: "#dc2626" }}
//           >
//             ⚠ Admin Warning
//           </div>

//           <p>
//             <b>Risk Level:</b>{" "}
//             <span className="badge red">{warning.riskLevel}</span>
//           </p>

//           <p>
//             <b>Message:</b> {warning.lastWarning}
//           </p>

//           <p style={{ color: "#b91c1c" }}>
//             This is a final notice. Continued violations may
//             result in account suspension.
//           </p>
//         </div>
//       )}

//       {/* ================= SEND MESSAGE ================= */}
//       <div className="card">
//         <h2 className="section-title">
//           Send Message to Admin
//         </h2>

//         <textarea
//           className="input"
//           style={{ width: "100%", height: 120 }}
//           placeholder="Type your message here..."
//           value={message}
//           onChange={(e) => setMessage(e.target.value)}
//         />

//         <div style={{ marginTop: 14 }}>
//           <button
//             className="btn"
//             onClick={sendMessage}
//             disabled={loading}
//           >
//             {loading ? "Sending..." : "📩 Send Message"}
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }



// import { useState } from "react";
// import api from "../../api";

// export default function UserDashboard() {
//   const [message, setMessage] = useState("");
//   const [loading, setLoading] = useState(false);

//   const userId = localStorage.getItem("userId");
//   const userName = localStorage.getItem("name");

//   /* ================= SEND MESSAGE ================= */
//   const sendMessage = async () => {
//     if (!message.trim()) {
//       alert("Please enter a message");
//       return;
//     }

//     try {
//       setLoading(true);

//       await api.post("/activity/message", {
//         userId,
//         userName,
//         message
//       });

//       alert("✅ Message sent successfully");
//       setMessage("");
//     } catch (err) {
//       alert(err.response?.data?.message || "❌ Failed to send message");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div>
//       <h1 className="page-title">User Dashboard</h1>

//       <div className="card">
//         <h2 className="section-title">Send Message to Admin</h2>

//         <textarea
//           className="input"
//           style={{ width: "100%", height: 120 }}
//           placeholder="Type your message here..."
//           value={message}
//           onChange={(e) => setMessage(e.target.value)}
//         />

//         <div style={{ marginTop: 14 }}>
//           <button
//             className="btn"
//             onClick={sendMessage}
//             disabled={loading}
//           >
//             {loading ? "Sending..." : "📩 Send Message"}
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }

import { useState } from "react";
import api from "../../api";

export default function UserDashboard() {
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const userName = localStorage.getItem("name") || "User";
  const userId = localStorage.getItem("userId");

  const sendMessage = async () => {
    if (!message.trim()) {
      alert("Please enter a message");
      return;
    }

    try {
      setLoading(true);

      await api.post("/activity/message", {
        userId,
        userName,
        message
      });

      setMessage("");
      alert("✅ Message sent to Admin");
    } catch (err) {
      alert(err.response?.data?.message || "❌ Failed to send message");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      {/* ================= HEADER ================= */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 28
        }}
      >
        <div>
          <h2 className="page-title">
            Welcome, <span style={{ color: "#2563eb" }}>{userName}</span>
          </h2>
          <p style={{ color: "#6b7280", fontSize: 13 }}>
            Secure Messaging • Compliance Monitoring System
          </p>
        </div>

        <div
          className="badge green"
          style={{ padding: "6px 14px", fontSize: 13 }}
        >
          Account Active
        </div>
      </div>

      {/* ================= MESSAGE COMPOSER ================= */}
      <div
        className="card"
        style={{
          maxWidth: 700,
          margin: "0 auto"
        }}
      >
        <div className="section-title">
          ✉️ Send Message to Administrator
        </div>

        <p style={{ fontSize: 13, color: "#6b7280", marginBottom: 10 }}>
          Your message will be reviewed by the compliance team. Avoid
          sharing sensitive or confidential information.
        </p>

        <textarea
          className="input"
          style={{
            width: "100%",
            height: 140,
            resize: "none"
          }}
          placeholder="Type your message here..."
          value={message}
          onChange={e => setMessage(e.target.value)}
        />

        <div
          style={{
            display: "flex",
            justifyContent: "flex-end",
            marginTop: 16
          }}
        >
          <button
            className="btn"
            onClick={sendMessage}
            disabled={loading}
            style={{ minWidth: 160 }}
          >
            {loading ? "Sending..." : "📩 Send Message"}
          </button>
        </div>
      </div>
    </div>
  );
}
