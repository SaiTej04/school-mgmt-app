import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { verifyToken } from '@/lib/auth';
import { generateUploadUrl } from '@/lib/s3';
import { UserRole } from '@/types';
import { DEMO_MODE, DEMO_TOKEN, mockSchools } from '@/lib/demo-data';

const MAX_FILE_SIZE = 10 * 1024 * 1024;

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

export async function POST(request: NextRequest) {
  const auth = await verifyAuth(request);
  if ('error' in auth) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  try {
    const body = await request.json();
    const { fileName, contentType, fileSize, schoolId: adminSchoolId } = body;

    if (!fileName || !contentType) {
      return NextResponse.json(
        { error: 'File name and content type are required' },
        { status: 400 }
      );
    }

    if (contentType !== 'application/pdf') {
      return NextResponse.json(
        { error: 'Only PDF files are allowed' },
        { status: 400 }
      );
    }

    if (fileSize && fileSize > MAX_FILE_SIZE) {
      return NextResponse.json(
        { error: 'File size exceeds 10MB limit' },
        { status: 400 }
      );
    }

    let schoolId: string;

    if (auth.role === UserRole.ADMIN) {
      if (!adminSchoolId) {
        return NextResponse.json(
          { error: 'School ID is required for admin uploads' },
          { status: 400 }
        );
      }
      schoolId = adminSchoolId;
    } else {
      // Demo mode
      if (DEMO_MODE) {
        const school = mockSchools.find((s: { userId: string }) => s.userId === 'school-user-1');
        if (!school) {
          return NextResponse.json(
            { error: 'School not found' },
            { status: 404 }
          );
        }
        schoolId = school.id;
      } else {
        const school = await prisma.school.findFirst({
          where: { userId: auth.userId },
        });

        if (!school) {
          return NextResponse.json(
            { error: 'School not found' },
            { status: 404 }
          );
        }
        schoolId = school.id;
      }
    }

    // Demo mode - return mock upload URL
    if (DEMO_MODE) {
      return NextResponse.json({
        uploadUrl: 'data:application/pdf;base64,', // Mock URL
        fileKey: `demo/${Date.now()}-${fileName}`,
        fileUrl: `#demo-file-${Date.now()}`,
        schoolId,
      });
    }

    const { uploadUrl, fileKey, fileUrl } = await generateUploadUrl(
      fileName,
      contentType,
      schoolId
    );

    return NextResponse.json({
      uploadUrl,
      fileKey,
      fileUrl,
      schoolId,
    });
  } catch (error) {
    console.error('Generate upload URL error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function PUT(request: NextRequest) {
  const auth = await verifyAuth(request);
  if ('error' in auth) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  try {
    const body = await request.json();
    const { fileName, fileKey, fileUrl, fileSize, mimeType, schoolId } = body;

    if (!fileName || !fileKey || !fileUrl) {
      return NextResponse.json(
        { error: 'Missing required file information' },
        { status: 400 }
      );
    }

    let targetSchoolId = schoolId;

    if (auth.role === UserRole.SCHOOL) {
      if (DEMO_MODE) {
        const school = mockSchools.find((s: { userId: string }) => s.userId === 'school-user-1');
        if (!school) {
          return NextResponse.json(
            { error: 'School not found' },
            { status: 404 }
          );
        }
        targetSchoolId = school.id;
      } else {
        const school = await prisma.school.findFirst({
          where: { userId: auth.userId },
        });

        if (!school) {
          return NextResponse.json(
            { error: 'School not found' },
            { status: 404 }
          );
        }
        targetSchoolId = school.id;
      }
    }

    // Demo mode - return mock document
    if (DEMO_MODE) {
      const document = {
        id: `doc-${Date.now()}`,
        name: fileName,
        s3Url: fileUrl,
        s3Key: fileKey,
        size: fileSize || 0,
        mimeType: mimeType || 'application/pdf',
        schoolId: targetSchoolId,
        uploadedAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      return NextResponse.json(document, { status: 201 });
    }

    const document = await prisma.document.create({
      data: {
        name: fileName,
        s3Url: fileUrl,
        s3Key: fileKey,
        size: fileSize || 0,
        mimeType: mimeType || 'application/pdf',
        schoolId: targetSchoolId,
      },
    });

    return NextResponse.json(document, { status: 201 });
  } catch (error) {
    console.error('Save document error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
