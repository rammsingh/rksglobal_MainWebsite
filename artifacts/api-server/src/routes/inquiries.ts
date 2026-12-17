import { Router, type IRouter } from "express";
import {
  getDb,
  inquiriesTable,
  inquiryInputSchema,
  insertInquirySchema,
} from "@workspace/db";

const router: IRouter = Router();

router.post("/inquiries", async (req, res) => {
  const input = inquiryInputSchema.safeParse(req.body);
  if (!input.success) {
    res.status(400).json({
      error: "Please check the submitted fields.",
      fields: input.error.flatten().fieldErrors,
    });
    return;
  }

  const values = {
    ...input.data,
    company: input.data.company || null,
    mobile: input.data.mobile || null,
    country: input.data.country || null,
    service: input.data.service || null,
    budget: input.data.budget || null,
  };

  try {
    const record = insertInquirySchema.parse(values);
    const database = getDb();
    const [inserted] = await database
      .insert(inquiriesTable)
      .values({
        ...record,
        source: "website",
        status: "new",
      })
      .returning({ id: inquiriesTable.id });

    res.status(201).json({
      success: true,
      inquiryId: inserted.id,
    });
  } catch (error) {
    req.log.error(
      {
        errorType: error instanceof Error ? error.name : "UnknownError",
      },
      "Failed to store inquiry",
    );
    res.status(503).json({
      error:
        "We could not save your inquiry right now. Please use WhatsApp or email instead.",
    });
  }
});

export default router;