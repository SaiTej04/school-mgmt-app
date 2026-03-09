import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { generateToken, comparePassword } from '@/lib/auth';
import { UserRole } from '@/types';
import { DEMO_MODE, mockUsers, mockPasswords, DEMO_TOKEN, mockSchools, getSchoolData } from '@/lib/demo-data';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { action, email, password } = body;

    if (action === 'login') {
      if (!email || !password) {
        return NextResponse.json(
          { error: 'Email and password are required' },
          { status: 400 }
        );
      }

      // Demo mode - use mock data
      if (DEMO_MODE) {
        const mockUser = mockUsers.find((u: { email: string }) => u.email === email);
        const mockPass = mockPasswords[email];

        if (!mockUser || mockPass !== password) {
          return NextResponse.json(
            { error: 'Invalid credentials' },
            { status: 401 }
          );
        }

        // For school users, get their school data
        let school = undefined;
        if (mockUser.role === UserRole.SCHOOL) {
          const schoolData = mockSchools.find((s: { email: string }) => s.email === email);
          if (schoolData) {
            const { sisters, documents, institution } = getSchoolData(schoolData.id);
            school = {
              ...schoolData,
              sisters,
              documents,
              institution,
            };
          }
        }

        return NextResponse.json({
          user: {
            id: mockUser.id,
            email: mockUser.email,
            role: mockUser.role,
            name: (mockUser as any).name || mockUser.email,
            school,
          },
          token: DEMO_TOKEN,
        });
      }

      // Production mode - use database
      const user = await prisma.user.findUnique({
        where: { email },
        include: { school: true },
      });

      if (!user || !comparePassword(password, user.password)) {
        return NextResponse.json(
          { error: 'Invalid credentials' },
          { status: 401 }
        );
      }

      const token = generateToken(user as any);

      return NextResponse.json({
        user: {
          id: user.id,
          email: user.email,
          role: user.role,
          school: user.school,
        },
        token,
      });
    }

    if (action === 'register') {
      return NextResponse.json(
        { error: 'Registration is disabled in demo mode' },
        { status: 403 }
      );
    }

    return NextResponse.json(
      { error: 'Invalid action' },
      { status: 400 }
    );
  } catch (error) {
    console.error('Auth error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
