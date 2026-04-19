import { dbConnect } from "../../../lib/db";
import Grave from "../../../lib/models/Grave";

export async function GET() {
  try {
    await dbConnect();

    const technologies = await Grave.distinct("languages");

    return Response.json(technologies);
  } catch (error) {
    return Response.json({ error}, { status: 500 });
  }
}

