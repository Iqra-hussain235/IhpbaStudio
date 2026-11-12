const { z } = require('zod');

const enquirySchema = z.object({
  fullName: z.string().trim().min(2, 'Full name is required').max(120),
  email: z.string().trim().email('Valid email is required').max(160),
  whatsapp: z
    .string()
    .trim()
    .min(7, 'WhatsApp number is required')
    .max(30)
    .regex(/^[+0-9\s()-]+$/, 'Invalid WhatsApp number'),
  eventType: z.string().trim().min(1, 'Event type is required'),
  eventDate: z.string().trim().optional().or(z.literal('')),
  eventLocation: z.string().trim().max(200).optional().or(z.literal('')),
  numberOfFunctions: z.coerce.number().int().min(1).max(20).optional(),
  designStyle: z.string().trim().max(80).optional().or(z.literal('')),
  colourTheme: z.string().trim().max(120).optional().or(z.literal('')),
  language: z.string().trim().max(60).optional().or(z.literal('')),
  invitationType: z.string().trim().max(80).optional().or(z.literal('')),
  instructions: z.string().trim().max(3000).optional().or(z.literal('')),
  attachments: z
    .array(
      z.object({
        filename: z.string().max(200),
        mimetype: z.string().max(120),
        size: z.number().max(5 * 1024 * 1024),
        data: z.string(), // base64
      })
    )
    .max(5)
    .optional(),
  // Honeypot field - must be empty
  website: z.string().max(0).optional().or(z.literal('')),
});

const ALLOWED_MIME = ['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'application/pdf', 'video/mp4'];
const MAX_FILE_SIZE = 5 * 1024 * 1024;
const MAX_FILES = 5;

const validateEnquiry = (body) => {
  const parsed = enquirySchema.safeParse(body);
  if (!parsed.success) {
    const errors = parsed.error.errors.map((e) => ({
      field: e.path.join('.'),
      message: e.message,
    }));
    return { success: false, errors };
  }

  const data = parsed.data;

  // Attachment validation
  if (data.attachments?.length) {
    if (data.attachments.length > MAX_FILES) {
      return { success: false, errors: [{ field: 'attachments', message: `Maximum ${MAX_FILES} files allowed` }] };
    }
    for (const file of data.attachments) {
      if (!ALLOWED_MIME.includes(file.mimetype)) {
        return { success: false, errors: [{ field: 'attachments', message: `File type ${file.mimetype} is not allowed` }] };
      }
      const approxSize = Math.ceil(file.data.length * 0.75);
      if (approxSize > MAX_FILE_SIZE) {
        return { success: false, errors: [{ field: 'attachments', message: `File ${file.filename} exceeds 5MB limit` }] };
      }
    }
  }

  return { success: true, data };
};

module.exports = { validateEnquiry };
