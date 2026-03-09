import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { verifyToken } from '@/lib/auth';
import { UserRole, type JWTPayload } from '@/types';
import { DEMO_MODE, DEMO_TOKEN, mockSchools, mockBranches } from '@/lib/demo-data';

async function verifyAuth(request: NextRequest): Promise<JWTPayload | { error: string; status: number }> {
  const authHeader = request.headers.get('authorization');
  if (!authHeader?.startsWith('Bearer ')) {
    return { error: 'Unauthorized', status: 401 };
  }

  const token = authHeader.substring(7);
  
  // Demo mode
  if (DEMO_MODE && token === DEMO_TOKEN) {
    return { userId: 'admin-1', email: 'admin@example.com', role: UserRole.ADMIN };
  }
  
  try {
    return verifyToken(token);
  } catch {
    return { error: 'Invalid token', status: 401 };
  }
}

export async function GET(request: NextRequest) {
  const auth = await verifyAuth(request);
  if ('error' in auth) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  try {
    const { searchParams } = new URL(request.url);
    const branchId = searchParams.get('branchId');

    // Demo mode
    if (DEMO_MODE) {
      let schools = [...mockSchools];
      if (branchId) {
        schools = schools.filter((s: { branchId: string }) => s.branchId === branchId);
      }
      if (auth.role === UserRole.SCHOOL) {
        schools = schools.filter((s: { userId: string }) => s.userId === 'school-user-1');
      }
      return NextResponse.json(schools);
    }

    if (auth.role === UserRole.ADMIN) {
      const schools = await prisma.school.findMany({
        where: branchId ? { branchId } : undefined,
        include: {
          branch: true,
          user: {
            select: { id: true, email: true, role: true },
          },
          _count: {
            select: { documents: true },
          },
        },
        orderBy: { createdAt: 'desc' },
      });

      return NextResponse.json(
        schools.map((school: { _count: { documents: number } }) => ({
          ...school,
          documentCount: school._count.documents,
        }))
      );
    } else {
      const school = await prisma.school.findFirst({
        where: { userId: auth.userId },
        include: {
          branch: true,
          user: {
            select: { id: true, email: true, role: true },
          },
          _count: {
            select: { documents: true },
          },
        },
      });

      if (!school) {
        return NextResponse.json({ error: 'School not found' }, { status: 404 });
      }

      return NextResponse.json([{
        ...school,
        documentCount: school._count.documents,
      }]);
    }
  } catch (error) {
    console.error('Get schools error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  const auth = await verifyAuth(request);
  if ('error' in auth) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  if (auth.role !== UserRole.ADMIN) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  }

  try {
    const body = await request.json();
    const { name, email, phone, address, branchId, password } = body;

    if (!name || !email || !branchId || !password) {
      return NextResponse.json(
        { error: 'Name, email, branchId, and password are required' },
        { status: 400 }
      );
    }

    // Demo mode
    if (DEMO_MODE) {
      const branch = mockBranches.find((b: { id: string }) => b.id === branchId);
      const newSchool = {
        id: `school-${Date.now()}`,
        name,
        email,
        phone,
        address,
        userId: `school-user-${Date.now()}`,
        branchId,
        branch,
        documentCount: 0,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      return NextResponse.json(newSchool, { status: 201 });
    }

    const existingUser = await prisma.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      return NextResponse.json(
        { error: 'Email already registered' },
        { status: 409 }
      );
    }

    const { hashPassword } = await import('@/lib/auth');
    const hashedPassword = hashPassword(password);

    const user = await prisma.user.create({
      data: {
        email,
        password: hashedPassword,
        role: UserRole.SCHOOL,
      },
    });

    const school = await prisma.school.create({
      data: {
        name,
        email,
        phone,
        address,
        userId: user.id,
        branchId,
      },
      include: {
        branch: true,
        user: {
          select: { id: true, email: true, role: true },
        },
      },
    });

    return NextResponse.json(school, { status: 201 });
  } catch (error) {
    console.error('Create school error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
