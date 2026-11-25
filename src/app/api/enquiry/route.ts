import { NextResponse } from "next/server";

interface EnquiryPayload {
  fullName?: string;
  companyName?: string;
  businessEmail?: string;
  contactNumber?: string;
  city?: string;
  serviceRequired?: string;
  fleetRequirement?: string;
  message?: string;
  website?: string; // honeypot
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as EnquiryPayload;

    // Honeypot check to silently drop automated spam
    if (body.website && body.website.trim().length > 0) {
      return NextResponse.json({
        success: true,
        message: "Enquiry received.",
      });
    }

    const fullName = body.fullName?.trim() || "";
    const companyName = body.companyName?.trim() || "";
    const businessEmail = body.businessEmail?.trim() || "";
    const contactNumber = body.contactNumber?.trim() || "";
    const city = body.city?.trim() || "";
    const serviceRequired = body.serviceRequired?.trim() || "";
    const message = body.message?.trim() || "";

    if (
      !fullName ||
      !companyName ||
      !businessEmail ||
      !contactNumber ||
      !city ||
      !serviceRequired ||
      !message
    ) {
      return NextResponse.json(
        { error: "Please fill in all required fields." },
        { status: 400 }
      );
    }

    if (!EMAIL_REGEX.test(businessEmail)) {
      return NextResponse.json(
        { error: "Please enter a valid business email address." },
        { status: 400 }
      );
    }

    if (contactNumber.replace(/\D/g, "").length < 10) {
      return NextResponse.json(
        { error: "Please enter a valid 10-digit contact number." },
        { status: 400 }
      );
    }

    const referenceId = `JSR-${Date.now().toString(36).toUpperCase()}`;

    // Log structured enquiry server-side (ready for SMTP / CRM webhook integration via env vars)
    console.info("[JSR_ENQUIRY]", {
      referenceId,
      fullName,
      companyName,
      businessEmail,
      contactNumber,
      city,
      serviceRequired,
      fleetRequirement: body.fleetRequirement?.trim() || "Not specified",
      submittedAt: new Date().toISOString(),
    });

    return NextResponse.json(
      {
        success: true,
        referenceId,
        message:
          "Thank you for contacting JSR Travels Pvt. Ltd. Our corporate mobility team will respond within 1 business day.",
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload. Please try again." },
      { status: 400 }
    );
  }
}
