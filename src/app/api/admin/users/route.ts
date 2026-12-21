import { NextResponse } from "next/server";
import { z } from "zod";
import { getAdminSessionUser, isAdminAuthenticated } from "@/lib/admin-auth";
import {
  createAdminUser,
  deleteAdminUser,
  getAdminUserByUsername,
  listAdminUsers,
  updateAdminUser,
} from "@/lib/admin-users-store";

const ROLES = ["SUPER_ADMIN", "OPERATION_HEAD", "SALES_MANAGER", "CONTENT_EDITOR"] as const;

const createUserSchema = z.object({
  username: z
    .string()
    .trim()
    .min(3, "Admin ID must be at least 3 characters")
    .max(32)
    .regex(/^[a-zA-Z0-9._-]+$/, "Admin ID can only contain letters, numbers, ., _, -"),
  fullName: z.string().trim().min(2, "Full name is required").max(80),
  email: z.string().trim().email("Enter a valid email address"),
  role: z.enum(ROLES),
  password: z.string().min(8, "Password must be at least 8 characters").max(64),
});

const patchUserSchema = z.object({
  id: z.string().min(1),
  role: z.enum(ROLES).optional(),
  active: z.boolean().optional(),
  password: z.string().min(8, "New password must be at least 8 characters").max(64).optional(),
});

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json(
      { success: false, message: "Unauthorized", data: null, meta: null },
      { status: 401 }
    );
  }
  const users = listAdminUsers();
  return NextResponse.json({
    success: true,
    message: "Admin users fetched",
    data: users,
    meta: { total: users.length },
  });
}

export async function POST(req: Request) {
  const currentUser = await getAdminSessionUser();
  if (!currentUser) {
    return NextResponse.json(
      { success: false, message: "Unauthorized", data: null, meta: null },
      { status: 401 }
    );
  }
  const caller = getAdminUserByUsername(currentUser);
  if (!caller || caller.role !== "SUPER_ADMIN") {
    return NextResponse.json(
      { success: false, message: "Forbidden: Super Admin role required", data: null, meta: null },
      { status: 403 }
    );
  }

  try {
    const body = await req.json();
    const parsed = createUserSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          message: parsed.error.issues[0]?.message ?? "Invalid user payload",
          data: null,
          meta: null,
        },
        { status: 400 }
      );
    }

    const result = createAdminUser(parsed.data);
    if (result.error || !result.user) {
      return NextResponse.json(
        { success: false, message: result.error ?? "Could not create user", data: null, meta: null },
        { status: 409 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: "Admin user created",
        data: result.user,
        meta: null,
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { success: false, message: "Failed to create user", data: null, meta: null },
      { status: 500 }
    );
  }
}

export async function PATCH(req: Request) {
  const currentUser = await getAdminSessionUser();
  if (!currentUser) {
    return NextResponse.json(
      { success: false, message: "Unauthorized", data: null, meta: null },
      { status: 401 }
    );
  }
  const caller = getAdminUserByUsername(currentUser);
  if (!caller || caller.role !== "SUPER_ADMIN") {
    return NextResponse.json(
      { success: false, message: "Forbidden: Super Admin role required", data: null, meta: null },
      { status: 403 }
    );
  }

  try {
    const body = await req.json();
    const parsed = patchUserSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          message: parsed.error.issues[0]?.message ?? "Invalid update payload",
          data: null,
          meta: null,
        },
        { status: 400 }
      );
    }

    const caller = getAdminUserByUsername(currentUser);
    if (!caller) {
      return NextResponse.json(
        { success: false, message: "Unauthorized", data: null, meta: null },
        { status: 401 }
      );
    }
    const isSuperAdmin = caller.role === "SUPER_ADMIN";
    const isSelfPasswordOnly =
      caller.id === parsed.data.id &&
      parsed.data.role === undefined &&
      parsed.data.active === undefined &&
      Boolean(parsed.data.password);

    if (!isSuperAdmin && !isSelfPasswordOnly) {
      return NextResponse.json(
        { success: false, message: "Forbidden: Super Admin role required", data: null, meta: null },
        { status: 403 }
      );
    }

    const updated = updateAdminUser(parsed.data.id, {
      role: parsed.data.role,
      active: parsed.data.active,
      password: parsed.data.password,
    });

    if (!updated) {
      return NextResponse.json(
        { success: false, message: "User not found", data: null, meta: null },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Admin user updated",
      data: updated,
      meta: null,
    });
  } catch {
    return NextResponse.json(
      { success: false, message: "Failed to update user", data: null, meta: null },
      { status: 500 }
    );
  }
}

export async function DELETE(req: Request) {
  const currentUser = await getAdminSessionUser();
  if (!currentUser) {
    return NextResponse.json(
      { success: false, message: "Unauthorized", data: null, meta: null },
      { status: 401 }
    );
  }
  const caller = getAdminUserByUsername(currentUser);
  if (!caller || caller.role !== "SUPER_ADMIN") {
    return NextResponse.json(
      { success: false, message: "Forbidden: Super Admin role required", data: null, meta: null },
      { status: 403 }
    );
  }

  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id")?.trim();
    if (!id) {
      return NextResponse.json(
        { success: false, message: "User ID required", data: null, meta: null },
        { status: 400 }
      );
    }

    const result = deleteAdminUser(id, currentUser);
    if (!result.ok) {
      return NextResponse.json(
        { success: false, message: result.error ?? "Cannot delete user", data: null, meta: null },
        { status: 400 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Admin user deleted",
      data: { id },
      meta: null,
    });
  } catch {
    return NextResponse.json(
      { success: false, message: "Failed to delete user", data: null, meta: null },
      { status: 500 }
    );
  }
}
