export async function GET() {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

  const content = `# Glowpoint

> Glowpoint is a beauty and skincare website featuring skincare products, online shopping, and appointment booking.

## Website

- Homepage: ${baseUrl}/
- Shop: ${baseUrl}/shop
- Booking: ${baseUrl}/booking

## Shopping

Visitors can browse skincare products, view product details, add products to a cart, and place orders through the checkout experience.

## Beauty Services

Visitors can explore beauty services and submit appointment booking requests.

## Customer Enquiries

Visitors can use the contact form to send enquiries.

## Important

Product prices, descriptions, and availability are displayed on their respective product pages. For the latest information, consult the website directly.
`;

  return new Response(content, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
}
