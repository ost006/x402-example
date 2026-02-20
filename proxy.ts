import { paymentProxy } from "@x402/next";
import { resourceServer, PAYMENT_RECIPIENT, NETWORK } from "@/lib/x402";

export const proxy = paymentProxy(
  {
    "/api/protected/:path*": {
      accepts: [
        {
          scheme: "exact",
          price: "$0.001",
          network: NETWORK,
          payTo: PAYMENT_RECIPIENT,
        },
      ],
      description: "Protected API endpoint requiring x402 payment",
      mimeType: "application/json",
    },
  },
  resourceServer,
);

export const config = {
  matcher: ["/api/protected/:path*"],
};
