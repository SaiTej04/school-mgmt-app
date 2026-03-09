import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { verifyToken } from '@/lib/auth';
import { hashPassword } from '@/lib/auth';
import { UserRole } from '@/types';

async function verifyAuth(request: NextRequest) {
  const authHeader = request.headers.get('authorization');
  if (!authHeader?.startsWith('Bearer ')) {
    return { error: 'Unauthorized', status: 401 };
  }

  const token = authHeader.substring(7);
  try {
    return verifyToken(token);
  } catch {
    return { error: 'Invalid token', status: 401 };
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const auth = await verifyAuth(request);
  if ('error' in auth) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  try {
    const body = await request.json();
    const { name, email, phone, address, branchId, password } = body;

    const school = await prisma.school.findUnique({
      where: { id: params.id },
    });

    if (!school) {
      return NextResponse.json({ error: 'School not found' }, { status: 404 });
    }

    if (auth.role === UserRole.SCHOOL && school.userId !== auth.userId) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    const updateData: any = {
      name,
      email,
      phone,
      address,
    };

    if (auth.role === UserRole.ADMIN && branchId) {
      updateData.branchId = branchId;
    }

    const updatedSchool = await prisma.school.update({
      where: { id: params.id },
      data: updateData,
      include: {
        branch: true,
        user: {
          select: { id: true, email: true, role: true },
        },
      },
    });

    if (password && auth.role === UserRole.ADMIN) {
      await prisma.user.update({
        where: { id: school.userId },
        data: { password: hashPassword(password) },
      });
    }

    return NextResponse.json(updatedSchool);
  } catch (error) {
    console.error('Update school error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const auth = await verifyAuth(request);
  if ('error' in auth) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  if (auth.role !== UserRole.ADMIN) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  }

  try {
    const school = await prisma.school.findUnique({
      where: { id: params.id },
    });

    if (!school) {
      return NextResponse.json({ error: 'School not found' }, { status: 404 });
    }

    await prisma.school.delete({
      where: { id: params.id },
    });

    await prisma.user.delete({
      where: { id: school.userId },
    });

    return NextResponse.json({ message: 'School deleted successfully' });
  } catch (error) {
    console.error('Delete school error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
