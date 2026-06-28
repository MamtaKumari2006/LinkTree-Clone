import clientPromise from "@/lib/mongodb";

export async function POST(request) {
  try {
    const body = await request.json();

    // MongoDB se connection
    const client = await clientPromise;
    const db = client.db("linktree"); // Ensure same database name
    const collection = db.collection("links");

    

    // Check if handle already exists
    const existingDoc = await collection.findOne({
      
      handle: body.handle,
    });

    if (existingDoc) {
      return Response.json(
        {
          success: false,
          error: true,
          message: "Handle already exists",
        },
        { status: 400 }
      );
    }

    // Insert data into MongoDB
    const result = await collection.insertOne(body);

    return Response.json({
      success: true,
      error: false,
      message: "Added successfully",
      result: result,
    });
  } catch (error) {
    console.error("POST Error:", error);
    return Response.json(
      {
        success: false,
        error: true,
        message: "Internal Server Error",
      },
      { status: 500 }
    );
  }
}