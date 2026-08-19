import pool from "../config/database.js";

export const createUser = async (req, res) => {
  try {
    const { firstName, lastName, mobile, age } = req.body;

    const result = await pool.query(
      `
      INSERT INTO users (first_name, last_name, mobile, age)
      VALUES ($1, $2, $3, $4)
      RETURNING id, first_name, last_name, mobile, age
      `,
      [firstName, lastName, mobile, age],
    );

    res.status(201).json({
      message: "User created successfully",
      user: result.rows[0],
    });
  } catch (error) {
    console.error("Create user error:", error);

    res.status(500).json({
      message: "Internal server error",
    });
  }
};
