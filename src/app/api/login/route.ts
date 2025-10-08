import { NextResponse } from "next/server";
import { loginUser } from "@/lib/users";

export async function POST(req: Request) {
  try {
    const { email, password } = await req.json();
    const user = await loginUser(email, password);

    const response = NextResponse.json({ success: true, user });

    // Enable CORS for mobile apps
    response.headers.append("Access-Control-Allow-Origin", "*");
    response.headers.append("Access-Control-Allow-Methods", "POST, OPTIONS");
    response.headers.append("Access-Control-Allow-Headers", "Content-Type");

    return response;
  } catch (error: unknown) {
    const message =
      error instanceof Error ? error.message : "Something went wrong";

    const response = NextResponse.json(
      { success: false, message },
      { status: 400 }
    );

    // Enable CORS for mobile apps
    response.headers.append("Access-Control-Allow-Origin", "*");
    response.headers.append("Access-Control-Allow-Methods", "POST, OPTIONS");
    response.headers.append("Access-Control-Allow-Headers", "Content-Type");

    return response;
  }
}

// Handle preflight (OPTIONS) requests
export async function OPTIONS() {
  const response = new NextResponse(null, { status: 204 });
  response.headers.append("Access-Control-Allow-Origin", "*");
  response.headers.append("Access-Control-Allow-Methods", "POST, OPTIONS");
  response.headers.append("Access-Control-Allow-Headers", "Content-Type");
  return response;
}
