import express from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";

const PORT = Number(process.env.PORT) || 3000;
const DB_FILE = path.join(process.cwd(), "bookings.json");

// Ensure default database file exists
if (!fs.existsSync(DB_FILE)) {
  fs.writeFileSync(DB_FILE, JSON.stringify([], null, 2), "utf-8");
}

// Function to read bookings safely
function readBookings(): any[] {
  try {
    if (fs.existsSync(DB_FILE)) {
      const data = fs.readFileSync(DB_FILE, "utf-8");
      return JSON.parse(data || "[]");
    }
  } catch (err) {
    console.error("Error reading database file:", err);
  }
  return [];
}

// Function to write bookings safely
function writeBookings(bookings: any[]): boolean {
  try {
    fs.writeFileSync(DB_FILE, JSON.stringify(bookings, null, 2), "utf-8");
    return true;
  } catch (err) {
    console.error("Error writing database file:", err);
    return false;
  }
}

async function startServer() {
  const app = express();

  // Allow larger payload sizes to handle base64 physique photos safely
  app.use(express.json({ limit: "50mb" }));
  app.use(express.urlencoded({ limit: "50mb", extended: true }));

  // API REST routes
  app.get("/api/bookings", (req, res) => {
    const list = readBookings();
    res.json({ success: true, bookings: list });
  });

  app.post("/api/bookings", (req, res) => {
    try {
      const {
        guestName,
        guestPhone,
        preferredTime,
        category,
        preferredDate,
        emailId,
        frontPhotoName,
        frontPhotoData,
        backPhotoName,
        backPhotoData,
        placeName,
        bookingMinutes,
        numCustomers,
        totalBill
      } = req.body;

      const list = readBookings();

      const newBooking = {
        id: "BK-" + Math.floor(1000 + Math.random() * 9000),
        createdAt: new Date().toISOString(),
        status: "PENDING",
        guestName: guestName || "Anonymous",
        guestPhone: guestPhone || "No Phone",
        preferredTime: preferredTime || "18:00",
        category: category || "BENGALI BOY",
        preferredDate: preferredDate || new Date().toISOString().split("T")[0],
        emailId: emailId || "",
        frontPhotoName: frontPhotoName || "",
        frontPhotoData: frontPhotoData || "",
        backPhotoName: backPhotoName || "",
        backPhotoData: backPhotoData || "",
        placeName: placeName || "Sevoke Road VIP Lounge",
        bookingMinutes: Number(bookingMinutes) || 30,
        numCustomers: Number(numCustomers) || 1,
        totalBill: Number(totalBill) || 500
      };

      list.unshift(newBooking);
      writeBookings(list);

      res.status(201).json({ success: true, booking: newBooking });
    } catch (err) {
      console.error("Post booking failed:", err);
      res.status(500).json({ success: false, error: "Internal Server Error" });
    }
  });

  app.put("/api/bookings/:id", (req, res) => {
    try {
      const id = req.params.id;
      const { status } = req.body;
      const list = readBookings();
      
      const idx = list.findIndex((b: any) => b.id === id);
      if (idx !== -1) {
        list[idx].status = status;
        writeBookings(list);
        res.json({ success: true });
      } else {
        res.status(404).json({ success: false, error: "Booking not found" });
      }
    } catch (err) {
      console.error("Update booking failed:", err);
      res.status(500).json({ success: false, error: "Internal Server Error" });
    }
  });

  app.delete("/api/bookings/:id", (req, res) => {
    try {
      const id = req.params.id;
      const list = readBookings();
      const newList = list.filter((b: any) => b.id !== id);
      writeBookings(newList);
      res.json({ success: true });
    } catch (err) {
      console.error("Delete booking failed:", err);
      res.status(500).json({ success: false, error: "Internal Server Error" });
    }
  });

  // Serve static UI assets or run Vite middleware
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[VELVET SERVER] running on port ${PORT}`);
  });
}

startServer();
