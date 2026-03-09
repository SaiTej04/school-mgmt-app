'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import { UserRole, SisterProfile, Document, Institution, Asset } from '@/types';
import {
  Building2,
  Users,
  FileText,
  LogOut,
  Cross,
  MapPin,
  Phone,
  Mail,
  Calendar,
  User,
  Heart,
  Upload,
  Download,
  Eye,
  GraduationCap,
  BookOpen,
  Edit2,
  Trash2,
  Plus,
  X,
  Save,
  Search,
  Filter,
} from 'lucide-react';

// Edit Modal Component
function EditModal({
  isOpen,
  onClose,
  title,
  children,
}: {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}) {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl p-6 w-full max-w-lg shadow-2xl max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold">{title}</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <X className="w-5 h-5" />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

export default function SchoolDashboard() {
  const router = useRouter();
  const { user, token, logout, isLoading } = useAuth();
  const [activeTab, setActiveTab] = useState<'overview' | 'sisters' | 'documents' | 'assets'>('overview');
  
  // Edit states
  const [editingSister, setEditingSister] = useState<SisterProfile | null>(null);
  const [editingAsset, setEditingAsset] = useState<Asset | null>(null);
  const [editingDocument, setEditingDocument] = useState<Document | null>(null);
  const [isAddingSister, setIsAddingSister] = useState(false);
  const [isAddingAsset, setIsAddingAsset] = useState(false);
  const [isAddingDocument, setIsAddingDocument] = useState(false);
  
  // Search and filter states
  const [sisterSearch, setSisterSearch] = useState('');
  const [documentSearch, setDocumentSearch] = useState('');
  const [documentFilter, setDocumentFilter] = useState('all');

  // Local data state for editing
  const [localSisters, setLocalSisters] = useState<SisterProfile[]>([]);
  const [localDocuments, setLocalDocuments] = useState<Document[]>([]);
  const [localAssets, setLocalAssets] = useState<Asset[]>([]);

  useEffect(() => {
    if (!isLoading && !user) {
      router.push('/login');
    } else if (user?.role === UserRole.ADMIN) {
      router.push('/admin');
    } else if (user?.school) {
      setLocalSisters(user.school.sisters || []);
      setLocalDocuments(user.school.documents || []);
      setLocalAssets(user.school.institution?.assets || []);
    }
  }, [user, isLoading, router]);

  if (isLoading || !user || !user.school) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-700 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading school data...</p>
        </div>
      </div>
    );
  }

  const school = user.school;
  const institution = school.institution;

  // Filtered data
  const filteredSisters = localSisters.filter(s => 
    s.religiousName.toLowerCase().includes(sisterSearch.toLowerCase()) ||
    s.civilName.toLowerCase().includes(sisterSearch.toLowerCase())
  );

  const filteredDocuments = localDocuments.filter(d => {
    const matchesSearch = d.name.toLowerCase().includes(documentSearch.toLowerCase());
    const matchesFilter = documentFilter === 'all' || d.category === documentFilter;
    return matchesSearch && matchesFilter;
  });

  // Sister form handlers
  const handleSaveSister = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const sisterData: SisterProfile = {
      id: editingSister?.id || `sister-${Date.now()}`,
      religiousName: formData.get('religiousName') as string,
      civilName: formData.get('civilName') as string,
      dateOfBirth: formData.get('dateOfBirth') as string,
      dateOfFirstProfession: formData.get('dateOfFirstProfession') as string || undefined,
      dateOfPerpetualProfession: formData.get('dateOfPerpetualProfession') as string || undefined,
      currentAssignment: school.name,
      schoolId: school.id,
      formationStage: formData.get('formationStage') as any,
      wingId: 'wing-b',
      documents: editingSister?.documents || [],
      createdAt: editingSister?.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    if (editingSister) {
      setLocalSisters(prev => prev.map(s => s.id === sisterData.id ? sisterData : s));
    } else {
      setLocalSisters(prev => [...prev, sisterData]);
    }
    setEditingSister(null);
    setIsAddingSister(false);
  };

  const handleDeleteSister = (id: string) => {
    if (confirm('Are you sure you want to delete this sister?')) {
      setLocalSisters(prev => prev.filter(s => s.id !== id));
    }
  };

  // Asset form handlers
  const handleSaveAsset = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const assetData: Asset = {
      id: editingAsset?.id || `asset-${Date.now()}`,
      type: formData.get('type') as string,
      description: formData.get('description') as string,
      value: formData.get('value') as string,
      documents: editingAsset?.documents || [],
    };

    if (editingAsset) {
      setLocalAssets(prev => prev.map(a => a.id === assetData.id ? assetData : a));
    } else {
      setLocalAssets(prev => [...prev, assetData]);
    }
    setEditingAsset(null);
    setIsAddingAsset(false);
  };

  const handleDeleteAsset = (id: string) => {
    if (confirm('Are you sure you want to delete this asset?')) {
      setLocalAssets(prev => prev.filter(a => a.id !== id));
    }
  };

  // Document handlers
  const handleSaveDocument = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const docData: Document = {
      id: editingDocument?.id || `doc-${Date.now()}`,
      name: formData.get('name') as string,
      category: formData.get('category') as any,
      wingId: 'wing-c',
      format: 'PDF',
      size: editingDocument?.size || 1000000,
      s3Url: '#',
      s3Key: `schools/${school.id}/${formData.get('name')}`,
      schoolId: school.id,
      uploadedAt: editingDocument?.uploadedAt || new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    if (editingDocument) {
      setLocalDocuments(prev => prev.map(d => d.id === docData.id ? docData : d));
    } else {
      setLocalDocuments(prev => [...prev, docData]);
    }
    setEditingDocument(null);
    setIsAddingDocument(false);
  };

  const handleDeleteDocument = (id: string) => {
    if (confirm('Are you sure you want to delete this document?')) {
      setLocalDocuments(prev => prev.filter(d => d.id !== id));
    }
  };

  const documentCategories = ['all', 'administrative', 'legal', 'finance', 'historical', 'vital-stats'];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Navigation */}
      <nav className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <Cross className="w-8 h-8 text-amber-700 mr-3" />
              <div>
                <h1 className="text-xl font-semibold text-gray-900">{school.name}</h1>
                <p className="text-xs text-gray-500">School Portal • CSSA Hyderabad Province</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-600">{user.name || user.email}</span>
              <button
                onClick={logout}
                className="flex items-center px-3 py-2 text-red-600 hover:text-red-700 text-sm"
              >
                <LogOut className="w-4 h-4 mr-2" />
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 bg-white min-h-screen border-r">
          <div className="p-4">
            <nav className="space-y-1">
              <button
                onClick={() => setActiveTab('overview')}
                className={`w-full flex items-center px-3 py-3 rounded-lg text-left ${
                  activeTab === 'overview' ? 'bg-amber-50 text-amber-700 border-l-4 border-amber-500' : 'hover:bg-gray-50 text-gray-700'
                }`}
              >
                <Building2 className={`w-5 h-5 mr-3 ${activeTab === 'overview' ? 'text-amber-600' : 'text-gray-400'}`} />
                School Overview
              </button>
              <button
                onClick={() => setActiveTab('sisters')}
                className={`w-full flex items-center px-3 py-3 rounded-lg text-left ${
                  activeTab === 'sisters' ? 'bg-amber-50 text-amber-700 border-l-4 border-amber-500' : 'hover:bg-gray-50 text-gray-700'
                }`}
              >
                <Users className={`w-5 h-5 mr-3 ${activeTab === 'sisters' ? 'text-amber-600' : 'text-gray-400'}`} />
                Sisters ({localSisters.length})
              </button>
              <button
                onClick={() => setActiveTab('documents')}
                className={`w-full flex items-center px-3 py-3 rounded-lg text-left ${
                  activeTab === 'documents' ? 'bg-amber-50 text-amber-700 border-l-4 border-amber-500' : 'hover:bg-gray-50 text-gray-700'
                }`}
              >
                <FileText className={`w-5 h-5 mr-3 ${activeTab === 'documents' ? 'text-amber-600' : 'text-gray-400'}`} />
                Documents ({localDocuments.length})
              </button>
              <button
                onClick={() => setActiveTab('assets')}
                className={`w-full flex items-center px-3 py-3 rounded-lg text-left ${
                  activeTab === 'assets' ? 'bg-amber-50 text-amber-700 border-l-4 border-amber-500' : 'hover:bg-gray-50 text-gray-700'
                }`}
              >
                <BookOpen className={`w-5 h-5 mr-3 ${activeTab === 'assets' ? 'text-amber-600' : 'text-gray-400'}`} />
                Assets & Property
              </button>
            </nav>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6">
          {activeTab === 'overview' && (
            <div className="space-y-6">
              {/* School Info Card */}
              <div className="bg-white rounded-lg shadow p-6">
                <div className="flex items-start justify-between">
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900">{school.name}</h2>
                    <div className="mt-2 space-y-2 text-sm text-gray-600">
                      <div className="flex items-center">
                        <MapPin className="w-4 h-4 mr-2" />
                        {school.address}
                      </div>
                      <div className="flex items-center">
                        <Mail className="w-4 h-4 mr-2" />
                        {school.email}
                      </div>
                      <div className="flex items-center">
                        <Phone className="w-4 h-4 mr-2" />
                        {school.phone}
                      </div>
                      <div className="flex items-center">
                        <Calendar className="w-4 h-4 mr-2" />
                        Established: {school.establishmentYear}
                      </div>
                    </div>
                  </div>
                  <div className="bg-amber-100 p-4 rounded-lg">
                    <GraduationCap className="w-12 h-12 text-amber-700" />
                  </div>
                </div>
              </div>

              {/* Stats Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-white rounded-lg shadow p-4">
                  <div className="flex items-center">
                    <div className="p-3 rounded-full bg-blue-100 mr-4">
                      <Users className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Sisters</p>
                      <p className="text-2xl font-bold text-gray-900">{localSisters.length}</p>
                    </div>
                  </div>
                </div>
                <div className="bg-white rounded-lg shadow p-4">
                  <div className="flex items-center">
                    <div className="p-3 rounded-full bg-green-100 mr-4">
                      <FileText className="w-6 h-6 text-green-600" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Documents</p>
                      <p className="text-2xl font-bold text-gray-900">{localDocuments.length}</p>
                    </div>
                  </div>
                </div>
                <div className="bg-white rounded-lg shadow p-4">
                  <div className="flex items-center">
                    <div className="p-3 rounded-full bg-purple-100 mr-4">
                      <BookOpen className="w-6 h-6 text-purple-600" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Assets</p>
                      <p className="text-2xl font-bold text-gray-900">{localAssets.length}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'sisters' && (
            <div>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900">Sisters at {school.name}</h2>
                <button
                  onClick={() => setIsAddingSister(true)}
                  className="flex items-center px-4 py-2 bg-amber-700 text-white rounded-lg hover:bg-amber-800"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Add Sister
                </button>
              </div>

              {/* Search */}
              <div className="mb-4 relative">
                <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search sisters..."
                  value={sisterSearch}
                  onChange={(e) => setSisterSearch(e.target.value)}
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg w-full md:w-64"
                />
              </div>
              
              {filteredSisters.length === 0 ? (
                <div className="bg-white rounded-lg shadow p-8 text-center">
                  <Users className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900">No Sisters Found</h3>
                  <p className="text-gray-500 mt-2">No sisters match your search.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {filteredSisters.map((sister: SisterProfile) => (
                    <div key={sister.id} className="bg-white rounded-lg shadow p-4">
                      <div className="flex items-start">
                        <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center mr-4">
                          <User className="w-6 h-6 text-blue-600" />
                        </div>
                        <div className="flex-1">
                          <h3 className="font-semibold text-gray-900">{sister.religiousName}</h3>
                          <p className="text-sm text-gray-500">{sister.civilName}</p>
                          <span className="inline-block mt-2 px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded">
                            {sister.formationStage}
                          </span>
                        </div>
                        <div className="flex space-x-1">
                          <button
                            onClick={() => setEditingSister(sister)}
                            className="p-1 text-gray-400 hover:text-blue-600"
                          >
                            <Edit2 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDeleteSister(sister.id)}
                            className="p-1 text-gray-400 hover:text-red-600"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                      <div className="mt-4 pt-4 border-t text-sm text-gray-600">
                        <p><span className="font-medium">Born:</span> {sister.dateOfBirth}</p>
                        <p><span className="font-medium">First Vows:</span> {sister.dateOfFirstProfession || 'N/A'}</p>
                        <p><span className="font-medium">Documents:</span> {sister.documents.length} files</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === 'documents' && (
            <div>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900">School Documents</h2>
                <button
                  onClick={() => setIsAddingDocument(true)}
                  className="flex items-center px-4 py-2 bg-amber-700 text-white rounded-lg hover:bg-amber-800"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Add Document
                </button>
              </div>

              {/* Search and Filter */}
              <div className="flex flex-wrap gap-4 mb-4">
                <div className="relative flex-1 min-w-[200px]">
                  <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="Search documents..."
                    value={documentSearch}
                    onChange={(e) => setDocumentSearch(e.target.value)}
                    className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg w-full"
                  />
                </div>
                <select
                  value={documentFilter}
                  onChange={(e) => setDocumentFilter(e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-lg"
                >
                  <option value="all">All Categories</option>
                  {documentCategories.filter(c => c !== 'all').map(cat => (
                    <option key={cat} value={cat}>{cat.charAt(0).toUpperCase() + cat.slice(1)}</option>
                  ))}
                </select>
              </div>
              
              {filteredDocuments.length === 0 ? (
                <div className="bg-white rounded-lg shadow p-8 text-center">
                  <FileText className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900">No Documents</h3>
                  <p className="text-gray-500 mt-2">No documents match your search.</p>
                </div>
              ) : (
                <div className="bg-white rounded-lg shadow overflow-hidden">
                  <table className="w-full">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Document Name</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Category</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Size</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Uploaded</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {filteredDocuments.map((doc: Document) => (
                        <tr key={doc.id}>
                          <td className="px-6 py-4">
                            <div className="flex items-center">
                              <FileText className="w-5 h-5 text-gray-400 mr-3" />
                              <span className="font-medium text-gray-900">{doc.name}</span>
                            </div>
                          </td>
                          <td className="px-6 py-4 text-sm text-gray-600">{doc.category}</td>
                          <td className="px-6 py-4 text-sm text-gray-600">{(doc.size / 1024 / 1024).toFixed(2)} MB</td>
                          <td className="px-6 py-4 text-sm text-gray-600">{new Date(doc.uploadedAt).toLocaleDateString()}</td>
                          <td className="px-6 py-4">
                            <div className="flex space-x-2">
                              <button className="p-1 text-gray-400 hover:text-gray-600">
                                <Eye className="w-4 h-4" />
                              </button>
                              <button
                                onClick={() => setEditingDocument(doc)}
                                className="p-1 text-gray-400 hover:text-blue-600"
                              >
                                <Edit2 className="w-4 h-4" />
                              </button>
                              <button
                                onClick={() => handleDeleteDocument(doc.id)}
                                className="p-1 text-gray-400 hover:text-red-600"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                              <button className="p-1 text-gray-400 hover:text-gray-600">
                                <Download className="w-4 h-4" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {activeTab === 'assets' && (
            <div>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-6">School Assets & Property</h2>
                <button
                  onClick={() => setIsAddingAsset(true)}
                  className="flex items-center px-4 py-2 bg-amber-700 text-white rounded-lg hover:bg-amber-800"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Add Asset
                </button>
              </div>
              
              {localAssets.length === 0 ? (
                <div className="bg-white rounded-lg shadow p-8 text-center">
                  <BookOpen className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900">No Assets Recorded</h3>
                  <p className="text-gray-500 mt-2">No assets have been recorded for this school yet.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {localAssets.map((asset: Asset) => (
                    <div key={asset.id} className="bg-white rounded-lg shadow p-4">
                      <div className="flex items-center mb-3">
                        <div className="p-2 bg-purple-100 rounded-lg mr-3">
                          <BookOpen className="w-5 h-5 text-purple-600" />
                        </div>
                        <div className="flex-1">
                          <h3 className="font-semibold text-gray-900">{asset.type}</h3>
                          <p className="text-lg font-bold text-purple-700">{asset.value}</p>
                        </div>
                        <div className="flex space-x-1">
                          <button
                            onClick={() => setEditingAsset(asset)}
                            className="p-1 text-gray-400 hover:text-blue-600"
                          >
                            <Edit2 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDeleteAsset(asset.id)}
                            className="p-1 text-gray-400 hover:text-red-600"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                      <p className="text-sm text-gray-600">{asset.description}</p>
                      <div className="mt-3 pt-3 border-t text-sm text-gray-500">
                        {asset.documents.length} property documents
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </main>
      </div>

      {/* Sister Edit/Add Modal */}
      <EditModal
        isOpen={!!editingSister || isAddingSister}
        onClose={() => { setEditingSister(null); setIsAddingSister(false); }}
        title={editingSister ? 'Edit Sister' : 'Add New Sister'}
      >
        <form onSubmit={handleSaveSister} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Religious Name</label>
            <input
              name="religiousName"
              defaultValue={editingSister?.religiousName}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Civil Name</label>
            <input
              name="civilName"
              defaultValue={editingSister?.civilName}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Date of Birth</label>
            <input
              name="dateOfBirth"
              type="date"
              defaultValue={editingSister?.dateOfBirth}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Formation Stage</label>
            <select
              name="formationStage"
              defaultValue={editingSister?.formationStage || 'Perpetually Professed'}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg"
            >
              <option value="Aspirant">Aspirant</option>
              <option value="Postulant">Postulant</option>
              <option value="Novice">Novice</option>
              <option value="Junior">Junior</option>
              <option value="Perpetually Professed">Perpetually Professed</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Date of First Profession</label>
            <input
              name="dateOfFirstProfession"
              type="date"
              defaultValue={editingSister?.dateOfFirstProfession}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Date of Perpetual Profession</label>
            <input
              name="dateOfPerpetualProfession"
              type="date"
              defaultValue={editingSister?.dateOfPerpetualProfession}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg"
            />
          </div>
          <div className="flex space-x-3 pt-4">
            <button
              type="button"
              onClick={() => { setEditingSister(null); setIsAddingSister(false); }}
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-2 bg-amber-700 text-white rounded-lg"
            >
              <Save className="w-4 h-4 inline mr-2" />
              Save
            </button>
          </div>
        </form>
      </EditModal>

      {/* Asset Edit/Add Modal */}
      <EditModal
        isOpen={!!editingAsset || isAddingAsset}
        onClose={() => { setEditingAsset(null); setIsAddingAsset(false); }}
        title={editingAsset ? 'Edit Asset' : 'Add New Asset'}
      >
        <form onSubmit={handleSaveAsset} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Asset Type</label>
            <select
              name="type"
              defaultValue={editingAsset?.type || 'Building'}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg"
            >
              <option value="Building">Building</option>
              <option value="Land">Land</option>
              <option value="Equipment">Equipment</option>
              <option value="Vehicle">Vehicle</option>
              <option value="Furniture">Furniture</option>
              <option value="Other">Other</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
            <textarea
              name="description"
              defaultValue={editingAsset?.description}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg"
              rows={3}
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Value</label>
            <input
              name="value"
              defaultValue={editingAsset?.value}
              placeholder="e.g., 5.5 Crores"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg"
              required
            />
          </div>
          <div className="flex space-x-3 pt-4">
            <button
              type="button"
              onClick={() => { setEditingAsset(null); setIsAddingAsset(false); }}
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-2 bg-amber-700 text-white rounded-lg"
            >
              <Save className="w-4 h-4 inline mr-2" />
              Save
            </button>
          </div>
        </form>
      </EditModal>

      {/* Document Edit/Add Modal */}
      <EditModal
        isOpen={!!editingDocument || isAddingDocument}
        onClose={() => { setEditingDocument(null); setIsAddingDocument(false); }}
        title={editingDocument ? 'Edit Document' : 'Add New Document'}
      >
        <form onSubmit={handleSaveDocument} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Document Name</label>
            <input
              name="name"
              defaultValue={editingDocument?.name}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
            <select
              name="category"
              defaultValue={editingDocument?.category || 'administrative'}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg"
            >
              <option value="administrative">Administrative</option>
              <option value="legal">Legal</option>
              <option value="finance">Finance</option>
              <option value="historical">Historical</option>
              <option value="vital-stats">Vital Stats</option>
            </select>
          </div>
          <div className="bg-amber-50 p-3 rounded-lg">
            <p className="text-sm text-amber-800">
              <strong>Note:</strong> In demo mode, document uploads are simulated. In production, this would allow file uploads to S3.
            </p>
          </div>
          <div className="flex space-x-3 pt-4">
            <button
              type="button"
              onClick={() => { setEditingDocument(null); setIsAddingDocument(false); }}
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-2 bg-amber-700 text-white rounded-lg"
            >
              <Save className="w-4 h-4 inline mr-2" />
              Save
            </button>
          </div>
        </form>
      </EditModal>
    </div>
  );
}
