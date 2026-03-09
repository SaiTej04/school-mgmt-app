'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import { UserRole, SisterProfile, Document, School } from '@/types';
import {
  BookOpen,
  Users,
  Building2,
  Shield,
  LogOut,
  Cross,
  Search,
  FileText,
  MapPin,
  Calendar,
  User,
  Heart,
  Landmark,
  GraduationCap,
  ChevronRight,
  X,
  Upload,
  Download,
  Eye,
  Home,
  LayoutDashboard,
  Filter,
  Plus,
  Trash2,
  Edit2,
  Save,
  ChevronDown,
  SlidersHorizontal,
} from 'lucide-react';
import { 
  WINGS, 
  mockSisters, 
  mockSchools, 
  mockHeritageDocuments, 
  mockFinanceDocuments,
  DOCUMENT_CATEGORIES,
  FORMATION_STAGES,
  getWingStats,
} from '@/lib/demo-data';

const ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  BookOpen,
  Users,
  Building2,
  Shield,
};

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

export default function CSSAAdminDashboard() {
  const router = useRouter();
  const { user, token, logout, isLoading } = useAuth();
  const [activeWing, setActiveWing] = useState<string>('wing-c'); // Start with Wing C (Schools)
  const [searchQuery, setSearchQuery] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState<string>('');

  useEffect(() => {
    if (!isLoading && !user) {
      router.push('/login');
    } else if (user && user.role !== UserRole.ADMIN) {
      router.push('/school/dashboard');
    }
  }, [user, isLoading, router]);

  if (isLoading || !user) return null;

  const currentWing = WINGS.find(w => w.id === activeWing);
  const WingIcon = currentWing ? ICONS[currentWing.icon] : BookOpen;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Navigation */}
      <nav className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <Cross className="w-8 h-8 text-amber-700 mr-3" />
              <div>
                <h1 className="text-xl font-semibold text-gray-900">CSSA Hyderabad Province</h1>
                <p className="text-xs text-gray-500">Provincial Admin Dashboard • 4-Wing Digital Archive</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-600">{user.email}</span>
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
        {/* Sidebar - Wings */}
        <aside className="w-72 bg-white min-h-screen border-r shadow-sm">
          <div className="p-4">
            <h2 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-4">Provincial Wings</h2>
            <nav className="space-y-2">
              {WINGS.map((wing) => {
                const Icon = ICONS[wing.icon] || BookOpen;
                const isActive = activeWing === wing.id;
                const stats = getWingStats(wing.id);
                return (
                  <button
                    key={wing.id}
                    onClick={() => setActiveWing(wing.id)}
                    className={`w-full text-left transition-all rounded-lg p-3 ${
                      isActive
                        ? `bg-${wing.color}-50 border-l-4 border-${wing.color}-500 shadow-sm`
                        : 'hover:bg-gray-50'
                    }`}
                  >
                    <div className="flex items-start">
                      <div className={`p-2 rounded-lg mr-3 ${isActive ? `bg-${wing.color}-100` : 'bg-gray-100'}`}>
                        <Icon className={`w-5 h-5 ${isActive ? `text-${wing.color}-600` : 'text-gray-500'}`} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <span className={`block text-sm font-semibold ${isActive ? `text-${wing.color}-900` : 'text-gray-700'}`}>
                            Wing {wing.code}
                          </span>
                          <span className={`text-xs px-2 py-0.5 rounded-full ${isActive ? `bg-${wing.color}-200 text-${wing.color}-800` : 'bg-gray-100 text-gray-600'}`}>
                            {stats.total}
                          </span>
                        </div>
                        <span className="block text-xs text-gray-500 mt-0.5 truncate">{wing.name}</span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="p-4 border-t">
            <h2 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Quick Stats</h2>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Total Schools</span>
                <span className="font-medium">{mockSchools.length}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Total Sisters</span>
                <span className="font-medium">{mockSisters.length}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Documents</span>
                <span className="font-medium">{mockHeritageDocuments.length + mockFinanceDocuments.length}</span>
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6 overflow-auto">
          {/* Wing Header */}
          <div className={`mb-6 p-6 rounded-xl bg-gradient-to-r from-${currentWing?.color}-50 to-white border border-${currentWing?.color}-100 shadow-sm`}>
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className={`p-3 rounded-xl bg-${currentWing?.color}-100 mr-4`}>
                  <WingIcon className={`w-10 h-10 text-${currentWing?.color}-600`} />
                </div>
                <div>
                  <div className="flex items-center space-x-2">
                    <span className={`px-2 py-0.5 text-xs font-bold rounded bg-${currentWing?.color}-200 text-${currentWing?.color}-800`}>
                      WING {currentWing?.code}
                    </span>
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900 mt-1">{currentWing?.name}</h2>
                  <p className="text-gray-600 mt-0.5">{currentWing?.description}</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <div className="relative">
                  <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder={`Search ${currentWing?.name}...`}
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg w-64 focus:ring-2 focus:ring-amber-500"
                  />
                </div>
                <button
                  onClick={() => { setModalType('upload'); setShowModal(true); }}
                  className="flex items-center px-4 py-2 bg-amber-700 text-white rounded-lg hover:bg-amber-800 shadow-sm"
                >
                  <Upload className="w-4 h-4 mr-2" />
                  Upload
                </button>
              </div>
            </div>
          </div>

          {/* Wing Content */}
          {activeWing === 'wing-a' && <WingAContent searchQuery={searchQuery} />}
          {activeWing === 'wing-b' && <WingBContent searchQuery={searchQuery} setModalType={setModalType} setShowModal={setShowModal} />}
          {activeWing === 'wing-c' && <WingCContent searchQuery={searchQuery} />}
          {activeWing === 'wing-d' && <WingDContent searchQuery={searchQuery} />}
        </main>
      </div>

      {/* Modals */}
      {showModal && (
        <UploadModal
          type={modalType}
          onClose={() => setShowModal(false)}
          wingId={activeWing}
        />
      )}
    </div>
  );
}

// Wing C: Apostolate & Mission (Schools) - with Edit/Filter functionality
function WingCContent({ searchQuery }: { searchQuery: string }) {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [selectedType, setSelectedType] = useState<string>('all');
  const [selectedLocation, setSelectedLocation] = useState<string>('all');
  const [yearRange, setYearRange] = useState<{ min: number; max: number }>({ min: 1950, max: 2024 });
  const [minSisters, setMinSisters] = useState<number>(0);
  const [showFilters, setShowFilters] = useState(false);
  const [editingSchool, setEditingSchool] = useState<School | null>(null);
  const [isAddingSchool, setIsAddingSchool] = useState(false);
  const [localSchools, setLocalSchools] = useState<School[]>(mockSchools);

  // Get unique locations
  const locations = Array.from(new Set(mockSchools.map(s => s.location).filter(Boolean)));
  const institutionTypes = ['all', 'School', 'Hospital', 'Social Centre', 'Other'];

  // Filter schools
  const filteredSchools = localSchools.filter(school => {
    const matchesSearch = school.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      school.location?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      school.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = selectedType === 'all' || school.type === selectedType;
    const matchesLocation = selectedLocation === 'all' || school.location === selectedLocation;
    const matchesYear = (school.establishmentYear || 0) >= yearRange.min && (school.establishmentYear || 0) <= yearRange.max;
    const matchesSisters = (school.sisterCount || 0) >= minSisters;
    return matchesSearch && matchesType && matchesLocation && matchesYear && matchesSisters;
  });

  const handleSaveSchool = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const schoolData: School = {
      id: editingSchool?.id || `school-${Date.now()}`,
      name: formData.get('name') as string,
      email: formData.get('email') as string,
      phone: formData.get('phone') as string,
      address: formData.get('address') as string,
      location: formData.get('location') as string,
      establishmentYear: parseInt(formData.get('establishmentYear') as string),
      type: formData.get('type') as string,
      userId: editingSchool?.userId || `user-${Date.now()}`,
      branchId: editingSchool?.branchId || 'branch-1',
      sisterCount: parseInt(formData.get('sisterCount') as string) || 0,
      documentCount: parseInt(formData.get('documentCount') as string) || 0,
      createdAt: editingSchool?.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    if (editingSchool) {
      setLocalSchools(prev => prev.map(s => s.id === schoolData.id ? schoolData : s));
    } else {
      setLocalSchools(prev => [...prev, schoolData]);
    }
    setEditingSchool(null);
    setIsAddingSchool(false);
  };

  const handleDeleteSchool = (id: string) => {
    if (confirm('Are you sure you want to delete this school?')) {
      setLocalSchools(prev => prev.filter(s => s.id !== id));
    }
  };

  return (
    <div>
      {/* Filter Bar */}
      <div className="bg-white rounded-lg shadow p-4 mb-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center px-3 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200"
            >
              <SlidersHorizontal className="w-4 h-4 mr-2" />
              Filters
              <ChevronDown className={`w-4 h-4 ml-2 transition-transform ${showFilters ? 'rotate-180' : ''}`} />
            </button>
            <span className="text-sm text-gray-500">
              Showing {filteredSchools.length} of {localSchools.length} schools
            </span>
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setIsAddingSchool(true)}
              className="flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
            >
              <Plus className="w-4 h-4 mr-2" />
              Add School
            </button>
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded ${viewMode === 'grid' ? 'bg-green-100 text-green-700' : 'text-gray-400 hover:text-gray-600'}`}
            >
              <LayoutDashboard className="w-5 h-5" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-2 rounded ${viewMode === 'list' ? 'bg-green-100 text-green-700' : 'text-gray-400 hover:text-gray-600'}`}
            >
              <FileText className="w-5 h-5" />
            </button>
          </div>
        </div>

        {showFilters && (
          <div className="border-t pt-4 grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1">Type</label>
              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
              >
                {institutionTypes.map(type => (
                  <option key={type} value={type}>{type === 'all' ? 'All Types' : type}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1">Location</label>
              <select
                value={selectedLocation}
                onChange={(e) => setSelectedLocation(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
              >
                <option value="all">All Locations</option>
                {locations.map(loc => (
                  <option key={loc} value={loc}>{loc}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1">Established After</label>
              <input
                type="number"
                value={yearRange.min}
                onChange={(e) => setYearRange(prev => ({ ...prev, min: parseInt(e.target.value) }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1">Min Sisters</label>
              <input
                type="number"
                value={minSisters}
                onChange={(e) => setMinSisters(parseInt(e.target.value) || 0)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
              />
            </div>
          </div>
        )}
      </div>

      {viewMode === 'grid' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredSchools.map(school => (
            <div key={school.id} className="bg-white rounded-lg shadow p-5 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between mb-3">
                <div className="p-2 bg-green-100 rounded-lg">
                  <Building2 className="w-6 h-6 text-green-600" />
                </div>
                <div className="flex space-x-1">
                  <button
                    onClick={() => setEditingSchool(school)}
                    className="p-1 text-gray-400 hover:text-blue-600"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDeleteSchool(school.id)}
                    className="p-1 text-gray-400 hover:text-red-600"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <h3 className="font-semibold text-gray-900 mb-1">{school.name}</h3>
              <p className="text-sm text-gray-500 mb-2">{school.location}</p>
              <div className="flex items-center space-x-3 text-sm text-gray-600 mb-3">
                <span className="px-2 py-1 bg-gray-100 rounded text-xs">Est. {school.establishmentYear}</span>
                <span className="flex items-center">
                  <Users className="w-4 h-4 mr-1" />
                  {school.sisterCount || 0}
                </span>
                <span className="flex items-center">
                  <FileText className="w-4 h-4 mr-1" />
                  {school.documentCount || 0}
                </span>
              </div>
              <div className="pt-3 border-t text-xs text-gray-500">
                {school.email}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">School</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Location</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Established</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Sisters</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Docs</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredSchools.map(school => (
                <tr key={school.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div className="flex items-center">
                      <Building2 className="w-5 h-5 text-green-600 mr-3" />
                      <div>
                        <p className="font-medium text-gray-900">{school.name}</p>
                        <p className="text-sm text-gray-500">{school.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">{school.location}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{school.establishmentYear}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{school.sisterCount}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{school.documentCount}</td>
                  <td className="px-6 py-4">
                    <div className="flex space-x-2">
                      <button
                        onClick={() => setEditingSchool(school)}
                        className="text-blue-600 hover:text-blue-700"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDeleteSchool(school.id)}
                        className="text-red-600 hover:text-red-700"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* School Edit/Add Modal */}
      <EditModal
        isOpen={!!editingSchool || isAddingSchool}
        onClose={() => { setEditingSchool(null); setIsAddingSchool(false); }}
        title={editingSchool ? 'Edit School' : 'Add New School'}
      >
        <form onSubmit={handleSaveSchool} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">School Name</label>
            <input
              name="name"
              defaultValue={editingSchool?.name}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <input
              name="email"
              type="email"
              defaultValue={editingSchool?.email}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
            <input
              name="phone"
              defaultValue={editingSchool?.phone}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
            <textarea
              name="address"
              defaultValue={editingSchool?.address}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg"
              rows={2}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Location/Area</label>
            <input
              name="location"
              defaultValue={editingSchool?.location}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Type</label>
              <select
                name="type"
                defaultValue={editingSchool?.type || 'School'}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
              >
                <option value="School">School</option>
                <option value="Hospital">Hospital</option>
                <option value="Social Centre">Social Centre</option>
                <option value="Other">Other</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Established Year</label>
              <input
                name="establishmentYear"
                type="number"
                defaultValue={editingSchool?.establishmentYear}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Number of Sisters</label>
              <input
                name="sisterCount"
                type="number"
                defaultValue={editingSchool?.sisterCount || 0}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Number of Documents</label>
              <input
                name="documentCount"
                type="number"
                defaultValue={editingSchool?.documentCount || 0}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
              />
            </div>
          </div>
          <div className="flex space-x-3 pt-4">
            <button
              type="button"
              onClick={() => { setEditingSchool(null); setIsAddingSchool(false); }}
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
            >
              <Save className="w-4 h-4 inline mr-2" />
              Save School
            </button>
          </div>
        </form>
      </EditModal>
    </div>
  );
}

// Wing A: Heritage & Spiritual Archive
function WingAContent({ searchQuery }: { searchQuery: string }) {
  const [activeTab, setActiveTab] = useState('founder');

  const tabs = [
    { id: 'founder', label: "Founder's Legacy", icon: BookOpen, count: 2 },
    { id: 'necrology', label: 'Necrology (Deceased Sisters)', icon: Heart, count: mockSisters.filter(s => s.isDeceased).length },
    { id: 'chronicles', label: 'Province Chronicles', icon: Calendar, count: 1 },
    { id: 'multimedia', label: 'Historical Multimedia', icon: FileText, count: 0 },
  ];

  const deceasedSisters = mockSisters.filter(s => s.isDeceased && (
    s.religiousName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.civilName.toLowerCase().includes(searchQuery.toLowerCase())
  ));

  return (
    <div>
      <div className="flex flex-wrap gap-2 mb-6">
        {tabs.map(({ id, label, icon: Icon, count }) => (
          <button
            key={id}
            onClick={() => setActiveTab(id)}
            className={`flex items-center px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              activeTab === id
                ? 'bg-amber-100 text-amber-800 border border-amber-200'
                : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
            }`}
          >
            <Icon className="w-4 h-4 mr-2" />
            {label}
            <span className={`ml-2 px-1.5 py-0.5 text-xs rounded ${activeTab === id ? 'bg-amber-200 text-amber-800' : 'bg-gray-100 text-gray-600'}`}>
              {count}
            </span>
          </button>
        ))}
      </div>

      {activeTab === 'founder' && (
        <div className="space-y-4">
          <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
            <h3 className="font-semibold text-amber-900 mb-2">About the Founder's Legacy</h3>
            <p className="text-sm text-amber-800">
              Digital copies of original letters, charism documents, and early history of CSSA in Hyderabad.
              These documents are preserved in PDF/A archival format for long-term accessibility.
            </p>
          </div>
        </div>
      )}

      {activeTab === 'necrology' && (
        <div className="space-y-4">
          {deceasedSisters.length === 0 ? (
            <div className="bg-white rounded-lg shadow p-8 text-center">
              <Heart className="w-12 h-12 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900">No Records Found</h3>
              <p className="text-gray-500 mt-2">No deceased sisters match your search.</p>
            </div>
          ) : (
            <div className="bg-white rounded-lg shadow overflow-hidden">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Religious Name</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Civil Name</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Dates</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {deceasedSisters.map(sister => (
                    <tr key={sister.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4">
                        <div className="flex items-center">
                          <Heart className="w-4 h-4 text-amber-500 mr-2" />
                          <span className="font-medium">{sister.religiousName}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600">{sister.civilName}</td>
                      <td className="px-6 py-4 text-sm">
                        <div>{sister.dateOfBirth} - {sister.dateOfDeath}</div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// Wing B: Personnel & Formation
function WingBContent({ 
  searchQuery, 
  setModalType, 
  setShowModal 
}: { 
  searchQuery: string;
  setModalType: (type: string) => void;
  setShowModal: (show: boolean) => void;
}) {
  const [activeTab, setActiveTab] = useState('active');
  const [selectedStage, setSelectedStage] = useState<string>('all');

  const tabs = [
    { id: 'active', label: 'Active Sisters', icon: Users, count: mockSisters.filter(s => !s.isDeceased).length },
    { id: 'formation', label: 'Formation Tracks', icon: GraduationCap, count: FORMATION_STAGES.length },
  ];

  const filteredSisters = mockSisters.filter(s => 
    !s.isDeceased && (
      s.religiousName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.civilName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.currentAssignment.toLowerCase().includes(searchQuery.toLowerCase())
    ) && (selectedStage === 'all' || s.formationStage === selectedStage)
  );

  const sistersByStage = FORMATION_STAGES.map(stage => ({
    stage,
    sisters: mockSisters.filter(s => s.formationStage === stage && !s.isDeceased),
  }));

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div className="flex flex-wrap gap-2">
          {tabs.map(({ id, label, icon: Icon, count }) => (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
              className={`flex items-center px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                activeTab === id
                  ? 'bg-blue-100 text-blue-800 border border-blue-200'
                  : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
              }`}
            >
              <Icon className="w-4 h-4 mr-2" />
              {label}
              <span className={`ml-2 px-1.5 py-0.5 text-xs rounded ${activeTab === id ? 'bg-blue-200 text-blue-800' : 'bg-gray-100 text-gray-600'}`}>
                {count}
              </span>
            </button>
          ))}
        </div>
        <button
          onClick={() => { setModalType('sister'); setShowModal(true); }}
          className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 shadow-sm"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Sister
        </button>
      </div>

      {activeTab === 'active' && (
        <div>
          <div className="flex items-center space-x-4 mb-4 bg-white p-3 rounded-lg border">
            <Filter className="w-4 h-4 text-gray-400" />
            <select
              value={selectedStage}
              onChange={(e) => setSelectedStage(e.target.value)}
              className="border-0 text-sm focus:ring-0 bg-transparent"
            >
              <option value="all">All Formation Stages</option>
              {FORMATION_STAGES.map(stage => (
                <option key={stage} value={stage}>{stage}</option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredSisters.map(sister => (
              <div key={sister.id} className="bg-white rounded-lg shadow p-4 hover:shadow-md transition-shadow">
                <div className="flex items-start">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-100 to-blue-200 flex items-center justify-center mr-4">
                    <User className="w-6 h-6 text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900">{sister.religiousName}</h3>
                    <p className="text-sm text-gray-500">{sister.civilName}</p>
                    <span className="inline-block mt-2 px-2 py-0.5 bg-blue-100 text-blue-800 text-xs rounded font-medium">
                      {sister.formationStage}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'formation' && (
        <div className="space-y-4">
          {sistersByStage.map(({ stage, sisters }) => (
            sisters.length > 0 && (
              <div key={stage} className="bg-white rounded-lg shadow overflow-hidden">
                <div className="px-6 py-4 border-b bg-gradient-to-r from-gray-50 to-white">
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold text-gray-900 flex items-center">
                      <GraduationCap className="w-5 h-5 mr-2 text-blue-500" />
                      {stage}
                    </h3>
                    <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full font-medium">
                      {sisters.length} sisters
                    </span>
                  </div>
                </div>
              </div>
            )
          ))}
        </div>
      )}
    </div>
  );
}

// Wing D: Finance & Legal
function WingDContent({ searchQuery }: { searchQuery: string }) {
  const [activeTab, setActiveTab] = useState('fcra');

  const tabs = [
    { id: 'fcra', label: 'FCRA & Audit', icon: Shield },
    { id: 'registration', label: 'Society Registration', icon: FileText },
    { id: 'insurance', label: 'Insurance', icon: Heart },
    { id: 'legal', label: 'Legal Documents', icon: Landmark },
  ];

  const filteredDocuments = mockFinanceDocuments.filter(d =>
    d.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (d.subcategory && d.subcategory.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div>
      <div className="flex flex-wrap gap-2 mb-6">
        {tabs.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => setActiveTab(id)}
            className={`flex items-center px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              activeTab === id
                ? 'bg-purple-100 text-purple-800 border border-purple-200'
                : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
            }`}
          >
            <Icon className="w-4 h-4 mr-2" />
            {label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredDocuments.map(doc => (
          <div key={doc.id} className="bg-purple-50 rounded-lg p-4 border border-purple-200 hover:shadow-md transition-shadow">
            <div className="flex items-start">
              <FileText className="w-10 h-10 text-purple-600 mr-3" />
              <div className="flex-1 min-w-0">
                <h4 className="font-medium text-gray-900 text-sm truncate">{doc.name}</h4>
                <p className="text-xs text-gray-500">{(doc.size / 1024 / 1024).toFixed(2)} MB • {doc.format || 'PDF'}</p>
              </div>
            </div>
            <div className="mt-3 flex items-center justify-between">
              <span className="px-2 py-0.5 text-xs rounded font-medium bg-purple-100 text-purple-800">
                {doc.subcategory || doc.category}
              </span>
              <div className="flex space-x-1">
                <button className="p-1.5 text-gray-400 hover:text-gray-600 hover:bg-white rounded">
                  <Eye className="w-4 h-4" />
                </button>
                <button className="p-1.5 text-gray-400 hover:text-gray-600 hover:bg-white rounded">
                  <Download className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// Upload Modal Component
function UploadModal({ type, onClose, wingId }: { type: string; onClose: () => void; wingId: string }) {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [category, setCategory] = useState<string>('');

  const wing = WINGS.find(w => w.id === wingId);
  const wingCategories: Record<string, string[]> = {
    'wing-a': ['Founder\'s Legacy', 'Necrology', 'Chronicles', 'Multimedia'],
    'wing-b': ['ID Documents', 'Vows Certificates', 'Formation Reports', 'Transfer Orders'],
    'wing-c': ['School Recognition', 'Property Deeds', 'Audit Reports', 'Staff Records'],
    'wing-d': ['FCRA', 'Audit', 'Insurance', 'Legal', 'Society Registration'],
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl p-6 w-full max-w-md shadow-2xl">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold">Upload Document</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <X className="w-5 h-5" />
          </button>
        </div>
        
        <div className="mb-4 p-3 bg-gray-50 rounded-lg">
          <p className="text-sm text-gray-600">Uploading to: <span className="font-semibold text-gray-900">{wing?.name}</span></p>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500"
            >
              <option value="">Select category...</option>
              {wingCategories[wingId]?.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-amber-400 transition-colors">
            <Upload className="w-10 h-10 text-gray-400 mx-auto mb-3" />
            <p className="text-sm text-gray-600 mb-1">
              {selectedFile ? selectedFile.name : 'Drag and drop your file here'}
            </p>
            <p className="text-xs text-gray-400">or</p>
            <input
              type="file"
              onChange={(e) => setSelectedFile(e.target.files?.[0] || null)}
              className="hidden"
              id="file-upload"
            />
            <label
              htmlFor="file-upload"
              className="mt-2 inline-block px-4 py-2 bg-amber-100 text-amber-700 rounded-lg cursor-pointer hover:bg-amber-200 text-sm font-medium"
            >
              Browse Files
            </label>
          </div>

          <div className="flex space-x-3">
            <button
              onClick={onClose}
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              onClick={() => { onClose(); }}
              disabled={!selectedFile}
              className="flex-1 px-4 py-2 bg-amber-700 text-white rounded-lg hover:bg-amber-800 disabled:opacity-50 font-medium"
            >
              Upload
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
