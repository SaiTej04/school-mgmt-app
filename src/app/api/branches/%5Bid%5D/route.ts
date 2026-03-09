import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { verifyToken } from '@/lib/auth';
import { UserRole } from '@/types';
import { DEMO_MODE, DEMO_TOKEN, mockBranches } from '@/lib/demo-data';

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

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const auth = await verifyAdmin(request);
  if ('error' in auth) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  try {
    const body = await request.json();
    const { name, location, description } = body;

    // Demo mode
    if (DEMO_MODE) {
      const branch = mockBranches.find((b: { id: string }) => b.id === params.id);
      if (!branch) {
        return NextResponse.json({ error: 'Branch not found' }, { status: 404 });
      }
      const updatedBranch = {
        ...branch,
        name: name || branch.name,
        location: location || branch.location,
        description: description || branch.description,
      };
      return NextResponse.json(updatedBranch);
    }

    const branch = await prisma.branch.update({
      where: { id: params.id },
      data: {
        name,
        location,
        description,
      },
    });

    return NextResponse.json(branch);
  } catch (error) {
    console.error('Update branch error:', error);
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
  const auth = await verifyAdmin(request);
  if ('error' in auth) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  try {
    // Demo mode
    if (DEMO_MODE) {
      return NextResponse.json({ message: 'Branch deleted successfully' });
    }

    await prisma.branch.delete({
      where: { id: params.id },
    });

    return NextResponse.json({ message: 'Branch deleted successfully' });
  } catch (error) {
    console.error('Delete branch error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
