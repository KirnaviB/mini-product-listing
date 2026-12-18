import { NextResponse } from "next/server";
import { query } from "@/lib/db";

// Ensure GET /api/products always reads fresh data from PostgreSQL.
export const dynamic = "force-dynamic";

/**
 * Normalize a database row for JSON responses.
 * PostgreSQL returns NUMERIC columns as strings; convert price to a number.
 */
function formatProduct(row) {
  return {
    id: row.id,
    name: row.name,
    category: row.category,
    price: Number(row.price),
    created_at: row.created_at,
  };
}

/**
 * Validate and sanitize the POST /api/products payload.
 * Returns { data } on success or { error } with a user-friendly message.
 */
function validateProductInput(body) {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return { error: "Request body must be a JSON object." };
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  if (!name) {
    return { error: "Product name is required." };
  }
  if (name.length > 100) {
    return { error: "Product name must be 100 characters or fewer." };
  }

  const category =
    typeof body.category === "string" ? body.category.trim() : "";
  if (!category) {
    return { error: "Category is required." };
  }
  if (category.length > 50) {
    return { error: "Category must be 50 characters or fewer." };
  }

  const rawPrice = body.price;
  const isBlankString =
    typeof rawPrice === "string" && rawPrice.trim() === "";

  if (
    rawPrice === undefined ||
    rawPrice === null ||
    typeof rawPrice === "boolean" ||
    isBlankString
  ) {
    return { error: "Price is required and must be a valid number." };
  }

  const parsedPrice = Number(rawPrice);
  if (!Number.isFinite(parsedPrice) || parsedPrice < 0) {
    return { error: "Price must be a valid number greater than or equal to 0." };
  }
  if (parsedPrice > 99999999.99) {
    return { error: "Price exceeds maximum allowed value (99,999,999.99)." };
  }

  return {
    data: {
      name,
      category,
      price: Math.round(parsedPrice * 100) / 100,
    },
  };
}

/**
 * Map database and configuration errors to clean HTTP responses
 * without exposing sensitive connection details.
 */
function handleDbError(error, action) {
  console.error(`Database error while attempting to ${action}:`, error);

  if (error?.message?.includes("DATABASE_URL is not set")) {
    return NextResponse.json(
      { error: "Database configuration is missing. Set DATABASE_URL in .env.local." },
      { status: 500 }
    );
  }

  if (error?.code === "ECONNREFUSED" || error?.code === "ENOTFOUND") {
    return NextResponse.json(
      { error: "Could not connect to PostgreSQL. Verify the database server is running." },
      { status: 503 }
    );
  }

  if (error?.code === "42P01") {
    return NextResponse.json(
      { error: "The 'products' table was not found. Run db/schema.sql first." },
      { status: 500 }
    );
  }

  return NextResponse.json(
    { error: `Failed to ${action}. Please try again.` },
    { status: 500 }
  );
}

/**
 * GET /api/products
 * Returns all products ordered by newest first.
 */
export async function GET() {
  try {
    const result = await query(
      "SELECT id, name, category, price, created_at FROM products ORDER BY created_at DESC, id DESC"
    );
    return NextResponse.json(result.rows.map(formatProduct), { status: 200 });
  } catch (error) {
    return handleDbError(error, "fetch products");
  }
}

/**
 * POST /api/products
 * Validates input, inserts a product using parameterized SQL, and returns 201.
 */
export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  const validation = validateProductInput(body);
  if (validation.error) {
    return NextResponse.json({ error: validation.error }, { status: 400 });
  }

  const { name, category, price } = validation.data;

  try {
    const result = await query(
      `INSERT INTO products (name, category, price)
       VALUES ($1, $2, $3)
       RETURNING id, name, category, price, created_at`,
      [name, category, price]
    );

    return NextResponse.json(formatProduct(result.rows[0]), { status: 201 });
  } catch (error) {
    return handleDbError(error, "create product");
  }
}
