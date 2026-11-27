import ContactMessage from '../models/ContactMessage.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { contactSchema } from '../utils/validators.js';

export const createContactMessage = asyncHandler(async (req, res) => {
  const parsed = contactSchema.parse(req.body);

  // Honeypot anti-spam check: silently reject automated bot submissions that fill hidden field
  if (parsed.website && parsed.website.trim().length > 0) {
    return res.status(200).json({
      success: true,
      message: 'Thank you for your message!',
    });
  }

  const saved = await ContactMessage.create({
    name: parsed.name,
    email: parsed.email,
    subject: parsed.subject,
    message: parsed.message,
  });

  return res.status(201).json({
    success: true,
    message: 'Your message has been sent successfully. I will get back to you soon!',
    data: {
      id: saved._id,
      createdAt: saved.createdAt,
    },
  });
});

export const getContactMessages = asyncHandler(async (_req, res) => {
  const messages = await ContactMessage.find().sort({ createdAt: -1 });

  res.status(200).json({
    success: true,
    count: messages.length,
    data: messages,
  });
});

export const markMessageRead = asyncHandler(async (req, res) => {
  const message = await ContactMessage.findById(req.params.id);
  if (!message) {
    res.status(404);
    throw new Error('Contact message not found.');
  }

  message.read = typeof req.body.read === 'boolean' ? req.body.read : !message.read;
  await message.save();

  res.status(200).json({
    success: true,
    data: message,
  });
});

export const deleteContactMessage = asyncHandler(async (req, res) => {
  const deleted = await ContactMessage.findByIdAndDelete(req.params.id);
  if (!deleted) {
    res.status(404);
    throw new Error('Contact message not found.');
  }

  res.status(200).json({
    success: true,
    message: 'Message deleted.',
    data: { id: req.params.id },
  });
});
