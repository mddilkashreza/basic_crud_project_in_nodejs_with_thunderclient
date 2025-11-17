export async function PUT(req) {
    const body = await req.json();

    return Response.json({
        message: "put request working!",
        method: "put",
        received: body
    });
};