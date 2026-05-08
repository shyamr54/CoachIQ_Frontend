import { Prisma, UserRole } from "@prisma/client";
import { Router } from "express";
import { z } from "zod";

import { asyncHandler } from "../../lib/async-handler";
import { AppError } from "../../lib/errors";
import { prisma } from "../../lib/prisma";
import { sendSuccess } from "../../lib/response";
import { idSchema, phoneSchema } from "../../lib/schemas";
import { requireAuth, requireRoles } from "../../middlewares/auth";
import { validate } from "../../middlewares/validate";

const listStudentsQuerySchema = z.object({
  batchId: idSchema.optional(),
  search: z.string().trim().min(1).optional()
});

const bulkStudentsSchema = z
  .array(
    z.object({
      name: z.string().trim().min(1),
      parentPhone: phoneSchema,
      batchId: idSchema.optional(),
      parentName: z.string().trim().optional(),
      rollNumber: z.string().trim().optional()
    })
  )
  .min(1, "At least one student is required");

const singleStudentSchema = z.object({
  name: z.string().trim().min(1),
  parentPhone: phoneSchema,
  batchId: idSchema.optional(),
  parentName: z.string().trim().optional(),
  rollNumber: z.string().trim().optional()
});

export const studentsRouter = Router();

studentsRouter.get(
  "/",
  requireAuth,
  validate({ query: listStudentsQuerySchema }),
  asyncHandler(async (req, res) => {
    const query = req.query as z.infer<typeof listStudentsQuerySchema>;
    const where: Prisma.StudentWhereInput = {
      coachingId: req.auth!.coachingId,
      isActive: true
    };

    if (query.batchId) {
      where.batchId = query.batchId;
    }

    if (query.search) {
      where.OR = [
        { name: { contains: query.search } },
        { rollNumber: { contains: query.search } },
        { parentPhone: { contains: query.search } }
      ];
    }

    const students = await prisma.student.findMany({
      where,
      orderBy: { name: "asc" },
      include: {
        batch: {
          select: { name: true, subject: true }
        }
      }
    });

    return sendSuccess(res, students);
  })
);

studentsRouter.post(
  "/bulk",
  requireAuth,
  requireRoles(UserRole.ADMIN),
  validate({ body: bulkStudentsSchema }),
  asyncHandler(async (req, res) => {
    const payload = req.body as z.infer<typeof bulkStudentsSchema>;

    const createdStudents = await prisma.$transaction(
      payload.map((student) =>
        prisma.student.create({
          data: {
            ...student,
            coachingId: req.auth!.coachingId
          }
        })
      )
    );

    return sendSuccess(res, createdStudents, 201);
  })
);

studentsRouter.patch(
  "/:id",
  requireAuth,
  requireRoles(UserRole.ADMIN),
  asyncHandler(async (req, res) => {
    const student = await prisma.student.findFirst({
      where: {
        id: req.params.id,
        coachingId: req.auth!.coachingId
      }
    });

    if (!student) {
      throw new AppError(404, "Student not found", "STUDENT_NOT_FOUND");
    }

    const updated = await prisma.student.update({
      where: { id: req.params.id },
      data: req.body
    });

    return sendSuccess(res, updated);
  })
);

studentsRouter.delete(
  "/:id",
  requireAuth,
  requireRoles(UserRole.ADMIN),
  asyncHandler(async (req, res) => {
    const student = await prisma.student.findFirst({
      where: {
        id: req.params.id,
        coachingId: req.auth!.coachingId
      }
    });

    if (!student) {
      throw new AppError(404, "Student not found", "STUDENT_NOT_FOUND");
    }

    await prisma.student.update({
      where: { id: req.params.id },
      data: { isActive: false }
    });

    return sendSuccess(res, { message: "Student deactivated successfully" });
  })
);

