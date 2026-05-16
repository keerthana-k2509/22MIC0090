import { useState, useEffect } from "react";
import "./App.css";
const CLIENT_ID = "ab9c5e3e-9f4f-415d-a78d-5c4d5c2d98df";
const CLIENT_SECRET = "ykRnJDQQrJVfaHCx";
const API_URL = "http://4.224.186.213/evaluation-service";

function App() {

  const [accessToken, setAccessToken] = useState("");
  const [notificationList, setNotificationList] = useState([]);
  const [selectedType, setSelectedType] = useState("All");
  const [readNotifications, setReadNotifications] = useState([]);
  const [activePage, setActivePage] = useState("all");

  useEffect(() => {
    generateToken();
  }, []);

  // Generate Access Token
  const generateToken = async () => {

    try {

      const response = await fetch(`${API_URL}/auth`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          clientID: CLIENT_ID,
          clientSecret: CLIENT_SECRET
        })
      });

      const data = await response.json();

      setAccessToken(data.access_token);

      loadNotifications(data.access_token);

    } catch (error) {

      console.log("Authentication Failed");
    }
  };

  // Fetch Notifications
  const loadNotifications = async (token) => {

    try {

      const response = await fetch(`${API_URL}/notifications`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      const data = await response.json();

      setNotificationList(data.notifications || []);

    } catch (error) {

      console.log("Unable to fetch notifications");
    }
  };

  // Mark Notification Read
  const handleRead = (id) => {

    if (!readNotifications.includes(id)) {
      setReadNotifications([...readNotifications, id]);
    }
  };

  // Priority Score
  const calculatePriority = (notification) => {

    let score = 0;

    if (notification.Type === "Placement") score += 30;
    else if (notification.Type === "Result") score += 20;
    else score += 10;

    // Recent notifications get more score
    const currentTime = new Date().getTime();
    const notificationTime = new Date(notification.Timestamp).getTime();

    const minutesDifference = (currentTime - notificationTime) / (1000 * 60);

    score -= minutesDifference * 0.1;

    return score;
  };

  // Top 10 Priority Notifications
  const priorityNotifications = [...notificationList]
    .filter(notification => !readNotifications.includes(notification.ID))
    .sort((a, b) => calculatePriority(b) - calculatePriority(a))
    .slice(0, 10);

  // Filter Notifications
  const displayedNotifications =
    selectedType === "All"
      ? notificationList
      : notificationList.filter(
          notification => notification.Type === selectedType
        );

  return (
    <div className="container">

      <h1>Campus Notification Center</h1>

      <div style={{ marginBottom: "20px" }}>

        <button onClick={() => setActivePage("all")}>
          All Notifications
        </button>

        <button
          onClick={() => setActivePage("priority")}
          style={{ marginLeft: "10px" }}
        >
          Priority Inbox
        </button>

        <button
          onClick={() => loadNotifications(accessToken)}
          style={{ marginLeft: "10px" }}
        >
          Refresh
        </button>

      </div>

      {activePage === "all" && (

        <div>

          <h2>Notification Feed</h2>

          <select
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
          >
            <option value="All">All</option>
            <option value="Placement">Placement</option>
            <option value="Result">Result</option>
            <option value="Event">Event</option>
          </select>

          {displayedNotifications.map((notification) => (

            <div
              key={notification.ID}
              style={{
                border: "1px solid #cccccc",
                padding: "12px",
                marginTop: "10px",
                borderRadius: "8px",
                backgroundColor: readNotifications.includes(notification.ID)
                  ? "#f4f4f4"
                  : "#ffffff"
              }}
            >

              <h3>{notification.Type}</h3>

              <p>{notification.Message}</p>

              <small>{notification.Timestamp}</small>

              <br /><br />

              {!readNotifications.includes(notification.ID) ? (

                <button onClick={() => handleRead(notification.ID)}>
                  Mark as Read
                </button>

              ) : (

                <span style={{ color: "green" }}>
                  ✓ Already Read
                </span>
              )}

            </div>
          ))}

        </div>
      )}

      {activePage === "priority" && (

        <div>

          <h2>Top 10 Priority Notifications</h2>

          {priorityNotifications.map((notification, index) => (

            <div
              key={notification.ID}
              style={{
                border: "2px solid royalblue",
                padding: "12px",
                marginTop: "10px",
                borderRadius: "10px"
              }}
            >

              <h3>
                #{index + 1} - {notification.Type}
              </h3>

              <p>{notification.Message}</p>

              <small>{notification.Timestamp}</small>

            </div>
          ))}

        </div>
      )}

    </div>
  );
}

export default App;