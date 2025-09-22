import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../context/AuthContext";

export default function MyBookingsPage() {
  const { user, token } = useContext(AuthContext);
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    fetch(`http://localhost:8080/booking/my-bookings/${user}`, {
      headers: { "Authorization": "Bearer " + token }
    })
      .then(res => res.json())
      .then(data => setBookings(data));
  }, [user, token]);

  return (
    <div className="mt-5 p-5">
      <h1 className="text-2xl">My Bookings</h1>
      <ul>
        {bookings.map(b => (
          <li key={b.id}>{b.productName} - {b.status}</li>
        ))}
      </ul>
    </div>
  );
}
