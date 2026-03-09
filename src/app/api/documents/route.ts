import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { verifyToken } from '@/lib/auth';
import { UserRole } from '@/types';
import { DEMO_MODE, DEMO_TOKEN, mockDocuments } from '@/lib/demo-data';

async function verifyAuth(request: NextRequest) {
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
    const schoolId = searchParams.get('schoolId');

    // Demo mode
    if (DEMO_MODE) {
      let docs = [...mockDocuments];
      if (schoolId) {
        docs = docs.filter((d) => d.schoolId === schoolId);
      }
      if (auth.role === UserRole.SCHOOL) {
        docs = docs.filter((d) => d.schoolId === 'school-1');
      }
      // Add download URL
      const docsWithUrl = docs.map((d) => ({
        ...d,
        downloadUrl: `#download-${d.id}`,
      }));
      return NextResponse.json(docsWithUrl);
    }

    let documents;

    if (auth.role === UserRole.ADMIN) {
      documents = await prisma.document.findMany({
        where: schoolId ? { schoolId } : undefined,
        include: {
          school: {
            include: {
              branch: true,
            },
          },
        },
        orderBy: { uploadedAt: 'desc' },
      });
    } else {
      const school = await prisma.school.findFirst({
        where: { userId: auth.userId },
      });

      if (!school) {
        return NextResponse.json({ error: 'School not found' }, { status: 404 });
      }

      documents = await prisma.document.findMany({
        where: { schoolId: school.id },
        include: {
          school: {
            include: {
              branch: true,
            },
          },
        },
        orderBy: { uploadedAt: 'desc' },
      });
    }

    const { generateDownloadUrl } = await import('@/lib/s3');
    const documentsWithDownloadUrl = await Promise.all(
      documents.map(async (doc: { s3Key: string }) => ({
        ...doc,
        downloadUrl: await generateDownloadUrl(doc.s3Key),
      }))
    );

    return NextResponse.json(documentsWithDownloadUrl);
  } catch (error) {
    console.error('Get documents error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  const auth = await verifyAuth(request);
  if ('error' in auth) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json(
        { error: 'Document ID is required' },
        { status: 400 }
      );
    }

    // Demo mode
    if (DEMO_MODE) {
      return NextResponse.json({ message: 'Document deleted successfully' });
    }

    const document = await prisma.document.findUnique({
      where: { id },
      include: { school: true },
    });

    if (!document) {
      return NextResponse.json(
        { error: 'Document not found' },
        { status: 404 }
      );
    }

    if (auth.role === UserRole.SCHOOL && document.school.userId !== auth.userId) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    const { deleteFileFromS3 } = await import('@/lib/s3');
    await deleteFileFromS3(document.s3Key);

    await prisma.document.delete({
      where: { id },
    });

    return NextResponse.json({ message: 'Document deleted successfully' });
  } catch (error) {
    console.error('Delete document error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
