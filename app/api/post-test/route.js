export async function POST(req) {
    const body = await req.json();

    return Response.json({
        message: "POST request working!",
        method: "POST",
        received: body
    });
};


