import { UserRole, SisterProfile, Institution, Document, WingType, DocumentCategory, FormationStage, School, Branch } from '@/types';

export const DEMO_MODE = process.env.NEXT_PUBLIC_DEMO_MODE === 'true';

// Mock Branches for API compatibility
export const mockBranches: Branch[] = [];

// Wings structure for CSSA Hyderabad
export const WINGS = [
  {
    id: 'wing-a',
    code: 'A',
    name: 'Heritage & Spiritual Archive',
    description: 'Founder\'s Legacy, Sister Profiles (Necrology), Province Chronicles, Historical Multimedia',
    icon: 'BookOpen',
    color: 'amber',
  },
  {
    id: 'wing-b',
    code: 'B',
    name: 'Personnel & Formation',
    description: 'Sisters\' Records, Formation Tracks, Transfers & Appointments',
    icon: 'Users',
    color: 'blue',
  },
  {
    id: 'wing-c',
    code: 'C',
    name: 'Apostolate & Mission',
    description: 'Institutions, Project Reports, Property & Land',
    icon: 'Building2',
    color: 'green',
  },
  {
    id: 'wing-d',
    code: 'D',
    name: 'Finance & Legal',
    description: 'FCRA & Audit, Society Registration, Insurance',
    icon: 'Shield',
    color: 'purple',
  },
] as const;

// Document categories with formats
export const DOCUMENT_CATEGORIES = [
  { id: DocumentCategory.VITAL_STATS, name: 'Vital Statistics', format: 'PDF/A (Archival)', examples: 'Birth, marriage, death certificates; census data' },
  { id: DocumentCategory.GEOSPATIAL, name: 'Geospatial Data', format: 'GIS Files (Shapefiles, GeoJSON)', examples: 'Land surveys, boundaries, infrastructure maps' },
  { id: DocumentCategory.ADMINISTRATIVE, name: 'Administrative', format: 'Searchable PDF (OCR)', examples: 'Council minutes, tax records, legal gazettes' },
  { id: DocumentCategory.HISTORICAL, name: 'Historical/Media', format: 'TIFF, WAV, MP4', examples: 'Manuscripts, photos, oral history audio/video' },
  { id: DocumentCategory.FINANCE, name: 'Finance', format: 'PDF/A, XLSX', examples: 'Audit reports, FCRA statements, bank records' },
  { id: DocumentCategory.LEGAL, name: 'Legal', format: 'PDF/A', examples: 'Society registration, insurance, property deeds' },
  { id: DocumentCategory.FORMATION, name: 'Formation', format: 'PDF, DOCX', examples: 'Progress reports, evaluation forms' },
  { id: DocumentCategory.SPIRITUAL, name: 'Spiritual', format: 'PDF/A', examples: 'Charism documents, retreat notes, prayer texts' },
];

// Formation Stages
export const FORMATION_STAGES = [
  FormationStage.ASPIRANT,
  FormationStage.POSTULANT,
  FormationStage.NOVICE,
  FormationStage.JUNIOR,
  FormationStage.PERPETUAL,
];

// Admin User
export const adminUser = {
  id: 'admin-1',
  email: 'admin@cssa-hyderabad.org',
  role: UserRole.ADMIN,
  name: 'Provincial Admin',
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
};

// Generate 50 Schools with individual logins
const schoolNames = [
  'St. Anne\'s High School', 'St. Joseph\'s Convent School', 'Holy Cross School', 'St. Mary\'s School',
  'Sacred Heart School', 'St. Anthony\'s School', 'St. Francis School', 'St. Clare\'s School',
  'St. Teresa\'s School', 'St. Xavier\'s School', 'Holy Trinity School', 'St. Jude\'s School',
  'St. Raphael\'s School', 'St. Gabriel\'s School', 'St. Michael\'s School', 'St. Paul\'s School',
  'St. Peter\'s School', 'St. John\'s School', 'St. Luke\'s School', 'St. Mark\'s School',
  'St. Matthew\'s School', 'St. James\'s School', 'St. Andrew\'s School', 'St. Thomas\'s School',
  'St. Philip\'s School', 'St. Bartholomew\'s School', 'St. Simon\'s School', 'St. Thaddeus\'s School',
  'St. Matthias\'s School', 'St. Barnabas\'s School', 'St. Stephen\'s School', 'St. Timothy\'s School',
  'St. Titus\'s School', 'St. Silas\'s School', 'St. Apollos\'s School', 'St. Aquila\'s School',
  'St. Priscilla\'s School', 'St. Lydia\'s School', 'St. Phoebe\'s School', 'St. Junia\'s School',
  'St. Persis\'s School', 'St. Tryphena\'s School', 'St. Tryphosa\'s School', 'St. Rufus\'s School',
  'St. Asyncritus\'s School', 'St. Phlegon\'s School', 'St. Hermes\'s School', 'St. Patrobas\'s School',
  'St. Hermas\'s School', 'St. Linus\'s School'
];

const locations = [
  'Secunderabad', 'Hyderabad', 'Malkajgiri', 'Alwal', 'Trimulgherry', 'Bowenpally',
  'Karkhana', 'Tarnaka', 'Habsiguda', 'Uppal', 'L.B. Nagar', 'Vanasthalipuram',
  'Meerpet', 'Saroornagar', 'Kothapet', 'Dilsukhnagar', 'Malakpet', 'Chaderghat',
  'Kachiguda', 'Narayanguda', 'Abids', 'Basheerbagh', 'Nampally', 'Lakdikapul',
  'Masab Tank', 'Tolichowki', 'Golconda', 'Mehdipatnam', 'Humayunnagar', 'Masab Tank',
  'Jubilee Hills', 'Banjara Hills', 'Madhapur', 'Hitech City', 'Kondapur',
  'Gachibowli', 'Serilingampally', 'Patancheru', 'Ramachandrapuram', 'BHEL',
  'Lingampally', 'Chandanagar', 'Miyapur', 'Kukatpally', 'Balanagar',
  'Moosapet', 'Erragadda', 'Ameerpet', 'Punjagutta'
];

// Generate 50 schools
export const mockSchools: School[] = schoolNames.map((name, index) => {
  const id = `school-${index + 1}`;
  const userId = `school-user-${index + 1}`;
  const location = locations[index % locations.length];
  const email = `${name.toLowerCase().replace(/[^a-z0-9]/g, '')}@cssa-hyderabad.org`;
  
  return {
    id,
    name,
    email,
    phone: `+91 40 ${40000000 + index}`,
    address: `${index + 1}-1-1, ${location}, Hyderabad, Telangana`,
    userId,
    location,
    branchId: `branch-${(index % 5) + 1}`,
    establishmentYear: 1960 + (index % 45),
    documentCount: Math.floor(Math.random() * 50) + 10,
    sisterCount: Math.floor(Math.random() * 10) + 2,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
});

// Generate school users
export const mockSchoolUsers = mockSchools.map((school, index) => ({
  id: school.userId,
  email: school.email,
  role: UserRole.SCHOOL,
  name: `Principal ${index + 1}`,
  schoolId: school.id,
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
}));

// All users combined
export const mockUsers = [adminUser, ...mockSchoolUsers];

// Passwords for all users
export const mockPasswords: Record<string, string> = {
  'admin@cssa-hyderabad.org': 'admin123',
};

// Add passwords for all school users
mockSchoolUsers.forEach(user => {
  mockPasswords[user.email] = 'school123';
});

// Demo Sisters (assigned to specific schools)
export const mockSisters: SisterProfile[] = [
  {
    id: 'sister-1',
    religiousName: 'Sr. Mary Grace',
    civilName: 'Maria Johnson',
    dateOfBirth: '1965-03-15',
    dateOfFirstProfession: '1990-05-20',
    dateOfPerpetualProfession: '1995-05-20',
    currentAssignment: mockSchools[0].name,
    schoolId: mockSchools[0].id,
    formationStage: FormationStage.PERPETUAL,
    wingId: 'wing-b',
    documents: [
      { id: 'doc-1', category: DocumentCategory.VITAL_STATS, name: 'Birth Certificate.pdf', uploadedAt: '2020-01-15' },
      { id: 'doc-2', category: DocumentCategory.ADMINISTRATIVE, name: 'Final Vows Certificate.pdf', uploadedAt: '1995-05-25' },
    ],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'sister-2',
    religiousName: 'Sr. Elizabeth Joy',
    civilName: 'Elizabeth Thomas',
    dateOfBirth: '1970-08-22',
    dateOfFirstProfession: '1995-12-08',
    dateOfPerpetualProfession: '2000-12-08',
    currentAssignment: mockSchools[0].name,
    schoolId: mockSchools[0].id,
    formationStage: FormationStage.PERPETUAL,
    wingId: 'wing-b',
    documents: [
      { id: 'doc-3', category: DocumentCategory.VITAL_STATS, name: 'Birth Certificate.pdf', uploadedAt: '2020-01-15' },
    ],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'sister-3',
    religiousName: 'Sr. Catherine Rose',
    civilName: 'Catherine Smith',
    dateOfBirth: '1990-11-05',
    dateOfFirstProfession: '2020-06-15',
    currentAssignment: mockSchools[1].name,
    schoolId: mockSchools[1].id,
    formationStage: FormationStage.JUNIOR,
    wingId: 'wing-b',
    documents: [],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'sister-4',
    religiousName: 'Sr. Teresa Marie',
    civilName: 'Teresa Williams',
    dateOfBirth: '1975-04-12',
    dateOfFirstProfession: '2000-08-25',
    dateOfPerpetualProfession: '2005-08-25',
    currentAssignment: mockSchools[1].name,
    schoolId: mockSchools[1].id,
    formationStage: FormationStage.PERPETUAL,
    wingId: 'wing-b',
    documents: [
      { id: 'doc-4', category: DocumentCategory.VITAL_STATS, name: 'Birth Certificate.pdf', uploadedAt: '2020-01-15' },
      { id: 'doc-5', category: DocumentCategory.ADMINISTRATIVE, name: 'Transfer Order.pdf', uploadedAt: '2018-06-20' },
    ],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'sister-5',
    religiousName: 'Sr. Margaret Mary',
    civilName: 'Margaret Wilson',
    dateOfBirth: '1935-04-10',
    dateOfFirstProfession: '1958-08-15',
    dateOfPerpetualProfession: '1963-08-15',
    dateOfDeath: '2020-02-28',
    currentAssignment: 'Deceased',
    formationStage: FormationStage.PERPETUAL,
    wingId: 'wing-a',
    isDeceased: true,
    necrology: 'Sr. Margaret Mary served the province for 62 years...',
    documents: [
      { id: 'doc-6', category: DocumentCategory.VITAL_STATS, name: 'Death Certificate.pdf', uploadedAt: '2020-03-05' },
      { id: 'doc-7', category: DocumentCategory.HISTORICAL, name: 'Funeral Photos.zip', uploadedAt: '2020-03-10' },
    ],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

// Generate more sisters for schools
for (let i = 0; i < mockSchools.length; i++) {
  const school = mockSchools[i];
  const numSisters = school.sisterCount || 3;
  
  for (let j = 0; j < numSisters; j++) {
    if (i < 2 && j < 2) continue; // Skip first 2 schools as they already have sisters above
    
    const sisterIndex = mockSisters.length + 1;
    mockSisters.push({
      id: `sister-${sisterIndex}`,
      religiousName: `Sr. ${['Mary', 'Elizabeth', 'Catherine', 'Teresa', 'Rita', 'Anne', 'Joseph', 'Clare', 'Francis', 'Agnes'][j % 10]} ${['Grace', 'Joy', 'Rose', 'Marie', 'Ann', 'Helen', 'Josephine', 'Clara', 'Francesca', 'Agnes'][Math.floor(j / 10) % 10]}`,
      civilName: `Sister ${sisterIndex}`,
      dateOfBirth: `${1960 + (j % 30)}-0${(j % 9) + 1}-15`,
      dateOfFirstProfession: `${1985 + (j % 20)}-05-20`,
      dateOfPerpetualProfession: `${1990 + (j % 20)}-05-20`,
      currentAssignment: school.name,
      schoolId: school.id,
      formationStage: FormationStage.PERPETUAL,
      wingId: 'wing-b',
      documents: [
        { id: `doc-sister-${sisterIndex}-1`, category: DocumentCategory.VITAL_STATS, name: 'Birth Certificate.pdf', uploadedAt: '2020-01-15' },
      ],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    });
  }
}

// School-specific documents
export const generateSchoolDocuments = (schoolId: string): Document[] => {
  const docs: Document[] = [];
  const categories = [DocumentCategory.ADMINISTRATIVE, DocumentCategory.LEGAL, DocumentCategory.FINANCE];
  const names = ['Recognition Certificate', 'Affiliation Document', 'Audit Report', 'Property Deed', 'Insurance Policy'];
  
  for (let i = 0; i < 5; i++) {
    docs.push({
      id: `doc-${schoolId}-${i}`,
      name: `${names[i % names.length]} ${2020 + (i % 4)}.pdf`,
      category: categories[i % categories.length],
      wingId: 'wing-c',
      subcategory: 'School Documents',
      format: 'PDF/A',
      size: 1200000 + (i * 500000),
      s3Url: '#',
      s3Key: `schools/${schoolId}/doc-${i}.pdf`,
      schoolId,
      uploadedAt: new Date(Date.now() - i * 86400000).toISOString(),
      updatedAt: new Date(Date.now() - i * 86400000).toISOString(),
    });
  }
  return docs;
};

// All documents combined
export const mockDocuments: Document[] = [
  ...mockSchools.flatMap(school => generateSchoolDocuments(school.id)),
];

// Demo Institutions
export const mockInstitutions: Institution[] = mockSchools.map((school, index) => ({
  id: `inst-${school.id}`,
  name: school.name,
  type: index % 3 === 0 ? 'Hospital' : index % 3 === 1 ? 'Social Centre' : 'Other',
  location: school.location,
  address: school.address,
  establishmentYear: school.establishmentYear,
  wingId: 'wing-c',
  schoolId: school.id,
  assets: [
    { id: `asset-${school.id}-1`, type: 'Building', description: 'Main Building', value: `${(Math.random() * 5 + 1).toFixed(1)} Crores`, documents: [] },
    { id: `asset-${school.id}-2`, type: 'Land', description: 'Campus Land', value: `${(Math.random() * 10 + 5).toFixed(1)} Crores`, documents: [] },
  ],
  documents: [],
  createdAt: school.createdAt,
  updatedAt: school.updatedAt,
}));

// Demo token
export const DEMO_TOKEN = 'demo-token-for-cssa-hyderabad';

// Helper to get school-specific data
export function getSchoolData(schoolId: string) {
  const school = mockSchools.find(s => s.id === schoolId);
  const sisters = mockSisters.filter(s => s.schoolId === schoolId);
  const documents = mockDocuments.filter(d => d.schoolId === schoolId);
  const institution = mockInstitutions.find(i => i.schoolId === schoolId);
  
  return {
    school,
    sisters,
    documents,
    institution,
  };
}

// Helper to get all schools for admin
export function getAllSchools() {
  return mockSchools.map(school => ({
    ...school,
    sisters: mockSisters.filter(s => s.schoolId === school.id).length,
    documents: mockDocuments.filter(d => d.schoolId === school.id).length,
  }));
}

// Wing A: Heritage & Spiritual Archive Documents
export const mockHeritageDocuments: Document[] = [
  {
    id: 'heritage-1',
    name: 'Founder\'s Original Letter - 1952.pdf',
    category: DocumentCategory.HISTORICAL,
    wingId: 'wing-a',
    subcategory: "Founder's Legacy",
    format: 'PDF/A',
    size: 2500000,
    s3Url: '#',
    s3Key: 'heritage/founders-letter.pdf',
    uploadedAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'heritage-2',
    name: 'Charism Document - CSSA Constitution.pdf',
    category: DocumentCategory.SPIRITUAL,
    wingId: 'wing-a',
    subcategory: 'Charism',
    format: 'PDF/A',
    size: 3200000,
    s3Url: '#',
    s3Key: 'heritage/charism.pdf',
    uploadedAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'heritage-3',
    name: 'Province History - 1960-2020.pdf',
    category: DocumentCategory.HISTORICAL,
    wingId: 'wing-a',
    subcategory: 'Chronicles',
    format: 'PDF/A',
    size: 15000000,
    s3Url: '#',
    s3Key: 'heritage/history.pdf',
    uploadedAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

// Wing D: Finance & Legal Documents
export const mockFinanceDocuments: Document[] = [
  {
    id: 'finance-1',
    name: 'FCRA Registration Certificate.pdf',
    category: DocumentCategory.LEGAL,
    wingId: 'wing-d',
    subcategory: 'FCRA',
    format: 'PDF/A',
    size: 1200000,
    s3Url: '#',
    s3Key: 'finance/fcra-certificate.pdf',
    uploadedAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'finance-2',
    name: 'Annual Audit Report 2023-24.pdf',
    category: DocumentCategory.FINANCE,
    wingId: 'wing-d',
    subcategory: 'Audit',
    format: 'PDF',
    size: 4500000,
    s3Url: '#',
    s3Key: 'finance/audit-2024.pdf',
    uploadedAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'finance-3',
    name: 'CSSA Hyderabad Society Registration.pdf',
    category: DocumentCategory.LEGAL,
    wingId: 'wing-d',
    subcategory: 'Society Registration',
    format: 'PDF/A',
    size: 2800000,
    s3Url: '#',
    s3Key: 'finance/society-registration.pdf',
    uploadedAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

// Wing stats helper
export function getWingStats(wingId: string) {
  switch (wingId) {
    case 'wing-a':
      return {
        total: mockHeritageDocuments.length + mockSisters.filter(s => s.isDeceased).length,
        categories: ['Founder\'s Legacy', 'Necrology', 'Chronicles'],
      };
    case 'wing-b':
      return {
        total: mockSisters.filter(s => !s.isDeceased).length,
        categories: ['Active Sisters', 'Formation', 'Deceased'],
      };
    case 'wing-c':
      return {
        total: mockSchools.length,
        categories: ['Schools', 'Hospitals', 'Social Centres'],
      };
    case 'wing-d':
      return {
        total: mockFinanceDocuments.length,
        categories: ['FCRA', 'Audit', 'Insurance', 'Legal'],
      };
    default:
      return { total: 0, categories: [] };
  }
}
