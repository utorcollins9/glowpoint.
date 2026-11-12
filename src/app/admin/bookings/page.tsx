import { createClient } from "@/lib/supabase-server";
import BookingStatusSelect from "./BookingStatusSelect";
import DeleteBookingButton from "./DeleteBookingButton";

export default async function AdminBookingsPage() {
  const supabase = await createClient();

  const { data: bookings, error } = await supabase
    .from("bookings")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    return (
      <main className="min-h-screen bg-[#f8f1eb] p-8">
        <h1 className="text-3xl font-semibold text-[#493126]">Bookings</h1>
        <p className="mt-4 text-red-600">
          Could not load bookings: {error.message}
        </p>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#f8f1eb] px-6 py-12 md:px-16">
      <div className="mx-auto max-w-7xl">
        <p className="text-sm font-medium text-[#805744]">
          GLOWPOINT ADMINISTRATION
        </p>

        <h1 className="mt-2 text-3xl font-semibold text-[#493126]">
          Customer Bookings
        </h1>

        <p className="mt-3 text-[#806b60]">
          Manage and review customer appointment requests.
        </p>

        <div className="mt-8 overflow-x-auto rounded-2xl border border-[#e5d8ce] bg-white shadow-md">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#f4ebe4] text-[#493126]">
              <tr>
                <th className="px-6 py-4">Customer</th>
                <th className="px-6 py-4">Phone</th>
                <th className="px-6 py-4">Service</th>
                <th className="px-6 py-4">Date</th>
                <th className="px-6 py-4">Time</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-[#eee4dc]">
              {bookings?.map((booking) => (
                <tr key={booking.id}>
                  <td className="px-6 py-4">
                    <p className="font-medium text-[#493126]">
                      {booking.customer_name}
                    </p>
                    <p className="mt-1 text-xs text-gray-500">
                      {booking.email}
                    </p>
                  </td>

                  <td className="px-6 py-4 text-gray-600">{booking.phone}</td>

                  <td className="px-6 py-4 text-gray-600">{booking.service}</td>

                  <td className="px-6 py-4 text-gray-600">
                    {booking.booking_date}
                  </td>

                  <td className="px-6 py-4 text-gray-600">
                    {booking.booking_time}
                  </td>

                  <td className="px-6 py-4">
                    <BookingStatusSelect
                      bookingId={booking.id}
                      currentStatus={booking.status}
                    />
                  </td>
                  <td className="px-6 py-4">
                    <DeleteBookingButton bookingId={booking.id} />
                  </td>
                </tr>
              ))}

              {(!bookings || bookings.length === 0) && (
                <tr>
                  <td
                    colSpan={7}
                    className="px-6 py-12 text-center text-gray-500"
                  >
                    No bookings found yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <p className="mt-4 text-sm text-[#806b60]">
          Total bookings: {bookings?.length || 0}
        </p>
      </div>
    </main>
  );
}
