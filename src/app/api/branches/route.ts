import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { verifyToken } from '@/lib/auth';
import { UserRole } from '@/types';
import { DEMO_MODE, mockBranches, DEMO_TOKEN } from '@/lib/demo-data';

async function verifyAdmin(request: NextRequest) {
  const authHeader = request.headers.get('authorization');
  if (!authHeader?.startsWith('Bearer ')) {
    return { error: 'Unauthorized', status: 401 };
  }

  const token = authHeader.substring(7);
  
  // Demo mode
  if (DEMO_MODE && token === DEMO_TOKEN) {
    return { userId: 'admin-1', role: UserRole.ADMIN };
  }
  
  try {
    const payload = verifyToken(token);
    if (payload.role !== UserRole.ADMIN) {
      return { error: 'Forbidden', status: 403 };
    }
    return { userId: payload.userId, role: payload.role };
  } catch {
    return { error: 'Invalid token', status: 401 };
  }
}

export async function GET(request: NextRequest) {
  const auth = await verifyAdmin(request);
  if ('error' in auth) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  try {
    // Demo mode
    if (DEMO_MODE) {
      return NextResponse.json(mockBranches);
    }

    const branches = await prisma.branch.findMany({
      include: {
        _count: {
          select: { schools: true },
        },
      },
      orderBy: { createdAt: 'desc' },
    });

    return NextResponse.json(
      branches.map((branch: { _count: { schools: number } }) => ({
        ...branch,
        schoolCount: branch._count.schools,
      }))
    );
  } catch (error) {
    console.error('Get branches error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  const auth = await verifyAdmin(request);
  if ('error' in auth) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  try {
    const body = await request.json();
    const { name, location, description } = body;

    if (!name) {
      return NextResponse.json(
        { error: 'Branch name is required' },
        { status: 400 }
      );
    }

    // Demo mode
    if (DEMO_MODE) {
      const newBranch = {
        id: `branch-${Date.now()}`,
        name,
        location,
        description,
        schoolCount: 0,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      return NextResponse.json(newBranch, { status: 201 });
    }

    const branch = await prisma.branch.create({
      data: {
        name,
        location,
        description,
      },
    });

    return NextResponse.json(branch, { status: 201 });
  } catch (error) {
    console.error('Create branch error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
