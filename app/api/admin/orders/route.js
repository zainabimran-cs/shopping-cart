import { connectToDatabase } from "@/lib/mongodb";
import { authOptions } from "@/lib/auth";
import { getServerSession } from "next-auth/next";
import { NextResponse } from "next/server";

// GET: Fetch all orders for admin with server-side pagination
export async function GET(request) {
  try {
    // 1. Check admin permission
    const session = await getServerSession(authOptions);

    if (!session?.user?.email) {
      return NextResponse.json(
        { message: "Please sign in first" },
        { status: 401 },
      );
    }

    if (!session.user.isAdmin) {
      return NextResponse.json(
        { message: "Not allowed" },
        { status: 403 },
      );
    }

    // 2. Get page and status from URL
    const searchParams = request.nextUrl.searchParams;

    const page = Number(searchParams.get("page") || 1);
    const status = searchParams.get("status");

    if (!Number.isInteger(page) || page < 1) {
      return NextResponse.json(
        { message: "Invalid page number" },
        { status: 400 },
      );
    }

    const allowedStatuses = [
      "pending",
      "paid",
      "shipped",
      "delivered",
      "cancelled",
    ];

    if (status && !allowedStatuses.includes(status)) {
      return NextResponse.json(
        { message: "Invalid order status" },
        { status: 400 },
      );
    }

    // 3. Create database filter
    const filter = status ? { status } : {};

    // 4. Connect to MongoDB
    const { db } = await connectToDatabase();

    const ordersCollection = db.collection("orders");

    const limit = 10;
    const skip = (page - 1) * limit;

    // 5. Fetch orders and count total orders
    const [orders, totalOrders] = await Promise.all([
      ordersCollection
        .find(filter)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .toArray(),

      ordersCollection.countDocuments(filter),
    ]);

    // 6. Return orders and pagination details
    return NextResponse.json({
      orders,
      totalOrders,
      currentPage: page,
      totalPages: Math.ceil(totalOrders / limit),
    });
  } catch (error) {
    console.error("GET ADMIN ORDERS ERROR:", error);

    return NextResponse.json(
      { message: "Failed to fetch orders" },
      { status: 500 },
    );
  }
}
