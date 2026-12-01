"use client";

import { useState } from "react";
import { useSession, signIn } from "next-auth/react";
import { useQuery } from "@tanstack/react-query";

async function fetchAdminOrders(page, status) {
  const params = new URLSearchParams({
    page: String(page),
  });

  if (status) {
    params.set("status", status);
  }

  const response = await fetch(`/api/admin/orders?${params}`);

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message);
  }

  return response.json();
}

export default function AdminOrdersPage() {
  const [page, setPage] = useState(1);
  const [status, setStatus] = useState("");

  const { data: session, status: authStatus } = useSession();

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["adminOrders", page, status],
    queryFn: () => fetchAdminOrders(page, status),
    enabled: authStatus === "authenticated" && session?.user?.isAdmin === true,
  });

  if (authStatus === "loading") return <p>Loading...</p>;

  if (!session) {
    return (
      <div className="p-6">
        <p>Please sign in to continue.</p>
        <button onClick={() => signIn("github")}>Sign in with GitHub</button>
      </div>
    );
  }

  if (!session.user?.isAdmin) {
    return <p className="p-6">You don&apos;t have permission to access this page.</p>;
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">All Orders</h1>

      <select
        value={status}
        onChange={(e) => {
          setStatus(e.target.value);
          setPage(1);
        }}
        className="border rounded px-3 py-2 mb-4"
      >
        <option value="">All Statuses</option>
        <option value="pending">Pending</option>
        <option value="paid">Paid</option>
        <option value="shipped">Shipped</option>
        <option value="delivered">Delivered</option>
        <option value="cancelled">Cancelled</option>
      </select>

      {isLoading && <p>Loading orders...</p>}

      {isError && <p className="text-red-600">{error.message}</p>}

      {data && (
        <>
          <p className="mb-3">Total Orders: {data.totalOrders}</p>

          {data.orders.length === 0 ? (
            <p>No orders found.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full border-collapse border">
                <thead>
                  <tr className="bg-gray-100">
                    <th className="border p-2">Order ID</th>
                    <th className="border p-2">Customer</th>
                    <th className="border p-2">Date</th>
                    <th className="border p-2">Status</th>
                    <th className="border p-2">Total</th>
                  </tr>
                </thead>

                <tbody>
                  {data.orders.map((order) => (
                    <tr key={order._id}>
                      <td className="border p-2">{order._id}</td>
                      <td className="border p-2">{order.userEmail}</td>
                      <td className="border p-2">
                        {new Date(order.createdAt).toLocaleDateString()}
                      </td>
                      <td className="border p-2 capitalize">
                        {order.status}
                      </td>
                      <td className="border p-2">Rs. {order.total}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          <div className="flex items-center gap-4 mt-4">
            <button
              onClick={() => setPage((oldPage) => oldPage - 1)}
              disabled={page === 1}
              className="border px-4 py-2 rounded disabled:opacity-50"
            >
              Previous
            </button>

            <span>
              Page {data.currentPage} of {data.totalPages}
            </span>

            <button
              onClick={() => setPage((oldPage) => oldPage + 1)}
              disabled={page >= data.totalPages}
              className="border px-4 py-2 rounded disabled:opacity-50"
            >
              Next
            </button>
          </div>
        </>
      )}
    </div>
  );
}
