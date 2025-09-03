import express from "express";

const router = express.Router();

// GET /accounts - ดู accounts ทั้งหมด
router.get("/", function (req, res) {
  res.send("View all accounts");
});

// GET /accounts/:id - ดู account ตาม id
router.get("/:id", function (req, res) {
  res.send("View an account by id");
});

// POST /accounts - สร้าง account ใหม่
router.post("/", function (req, res) {
  res.send("Create an account");
});

// PUT /accounts/:id - อัปเดต account
router.put("/:id", function (req, res) {
  res.send("Update an account by id");
});

// DELETE /accounts/:id - ลบ account
router.delete("/:id", function (req, res) {
  res.send("Delete an account by id");
});

export default router;
