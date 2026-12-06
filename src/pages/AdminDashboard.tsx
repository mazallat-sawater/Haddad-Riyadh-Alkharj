import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Edit, Trash2, LogOut, LayoutDashboard, FileText, Image as ImageIcon, Save, Settings, Mail, HelpCircle, Layers, X, Upload, Check } from 'lucide-react';
import { useSupabaseAuth } from '@/contexts/SupabaseAuthContext';
import { 
  contentManager, 
  projectsManager, 
  servicesManager, 
  galleryManager, 
  faqManager, 
  contactManager,
  uploadImage,
  SiteContent,
  Project,
  Service,
  GalleryItem,
  FAQ,
  ContactMessage
} from '@/lib/supabaseContentManager';

type TabType = 'content' | 'projects' | 'services' | 'gallery' | 'faq' | 'messages';

export const AdminDashboard = () => {
  const { user, isAdmin, signOut } = useSupabaseAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<TabType>('content');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  // Content state
  const [content, setContent] = useState<Record<string, SiteContent>>({});
  const [activeSection, setActiveSection] = useState('company');

  // Projects state
  const [projects, setProjects] = useState<Project[]>([]);
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [projectForm, setProjectForm] = useState<Partial<Project>>({});

  // Services state
  const [services, setServices] = useState<Service[]>([]);
  const [editingService, setEditingService] = useState<Service | null>(null);
  const [serviceForm, setServiceForm] = useState<Partial<Service>>({});

  // Gallery state
  const [gallery, setGallery] = useState<GalleryItem[]>([]);
  const [editingGalleryItem, setEditingGalleryItem] = useState<GalleryItem | null>(null);
  const [galleryForm, setGalleryForm] = useState<Partial<GalleryItem>>({});

  // FAQ state
  const [faqs, setFaqs] = useState<FAQ[]>([]);
  const [editingFaq, setEditingFaq] = useState<FAQ | null>(null);
  const [faqForm, setFaqForm] = useState<Partial<FAQ>>({});

  // Messages state
  const [messages, setMessages] = useState<ContactMessage[]>([]);

  useEffect(() => {
    if (!user && !isAdmin) {
      navigate('/admin/login');
    } else {
      loadData();
    }
  }, [user, isAdmin, navigate]);

  const loadData = async () => {
    setLoading(true);
    try {
      await Promise.all([
        loadContent(),
        loadProjects(),
        loadServices(),
        loadGallery(),
        loadFAQs(),
        loadMessages()
      ]);
    } catch (error) {
      console.error('Error loading data:', error);
    }
    setLoading(false);
  };

  const loadContent = async () => {
    const data = await contentManager.getAll();
    setContent(data);
  };

  const loadProjects = async () => {
    const data = await projectsManager.getAllIncludingInactive();
    setProjects(data);
  };

  const loadServices = async () => {
    const data = await servicesManager.getAllIncludingInactive();
    setServices(data);
  };

  const loadGallery = async () => {
    const data = await galleryManager.getAllIncludingInactive();
    setGallery(data);
  };

  const loadFAQs = async () => {
    const data = await faqManager.getAllIncludingInactive();
    setFaqs(data);
  };

  const loadMessages = async () => {
    const data = await contactManager.getAll();
    setMessages(data);
  };

  const handleSaveContent = async () => {
    setSaving(true);
    try {
      for (const [key, item] of Object.entries(content)) {
        await contentManager.set(
          key, 
          item.content_value, 
          item.content_type as any, 
          item.section, 
          item.description || undefined
        );
      }
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    } catch (error) {
      console.error('Error saving content:', error);
      alert('حدث خطأ أثناء حفظ المحتوى');
    }
    setSaving(false);
  };

  const handleProjectSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (editingProject) {
        await projectsManager.update(editingProject.id, projectForm);
      } else {
        await projectsManager.create({
          title: projectForm.title || '',
          description: projectForm.description || '',
          image: projectForm.image || null,
          link: projectForm.link || '',
          display_order: projectForm.display_order || 0,
          is_active: projectForm.is_active !== false
        });
      }
      setEditingProject(null);
      setProjectForm({});
      await loadProjects();
    } catch (error) {
      console.error('Error saving project:', error);
      alert('حدث خطأ أثناء حفظ المشروع');
    }
    setSaving(false);
  };

  const handleDeleteProject = async (id: string) => {
    if (window.confirm('هل أنت متأكد من حذف هذا المشروع؟')) {
      try {
        await projectsManager.delete(id);
        await loadProjects();
      } catch (error) {
        console.error('Error deleting project:', error);
        alert('حدث خطأ أثناء حذف المشروع');
      }
    }
  };

  const handleServiceSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (editingService) {
        await servicesManager.update(editingService.id, serviceForm);
      } else {
        await servicesManager.create({
          title: serviceForm.title || '',
          description: serviceForm.description || '',
          icon: serviceForm.icon || null,
          display_order: serviceForm.display_order || 0,
          is_active: serviceForm.is_active !== false
        });
      }
      setEditingService(null);
      setServiceForm({});
      await loadServices();
    } catch (error) {
      console.error('Error saving service:', error);
      alert('حدث خطأ أثناء حفظ الخدمة');
    }
    setSaving(false);
  };

  const handleDeleteService = async (id: string) => {
    if (window.confirm('هل أنت متأكد من حذف هذه الخدمة؟')) {
      try {
        await servicesManager.delete(id);
        await loadServices();
      } catch (error) {
        console.error('Error deleting service:', error);
        alert('حدث خطأ أثناء حذف الخدمة');
      }
    }
  };

  const handleGallerySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (editingGalleryItem) {
        await galleryManager.update(editingGalleryItem.id, galleryForm);
      } else {
        await galleryManager.create({
          title: galleryForm.title || null,
          image: galleryForm.image || '',
          category: galleryForm.category || null,
          display_order: galleryForm.display_order || 0,
          is_active: galleryForm.is_active !== false
        });
      }
      setEditingGalleryItem(null);
      setGalleryForm({});
      await loadGallery();
    } catch (error) {
      console.error('Error saving gallery item:', error);
      alert('حدث خطأ أثناء حفظ الصورة');
    }
    setSaving(false);
  };

  const handleDeleteGalleryItem = async (id: string) => {
    if (window.confirm('هل أنت متأكد من حذف هذه الصورة؟')) {
      try {
        await galleryManager.delete(id);
        await loadGallery();
      } catch (error) {
        console.error('Error deleting gallery item:', error);
        alert('حدث خطأ أثناء حذف الصورة');
      }
    }
  };

  const handleFaqSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (editingFaq) {
        await faqManager.update(editingFaq.id, faqForm);
      } else {
        await faqManager.create({
          question: faqForm.question || '',
          answer: faqForm.answer || '',
          display_order: faqForm.display_order || 0,
          is_active: faqForm.is_active !== false
        });
      }
      setEditingFaq(null);
      setFaqForm({});
      await loadFAQs();
    } catch (error) {
      console.error('Error saving FAQ:', error);
      alert('حدث خطأ أثناء حفظ السؤال');
    }
    setSaving(false);
  };

  const handleDeleteFaq = async (id: string) => {
    if (window.confirm('هل أنت متأكد من حذف هذا السؤال؟')) {
      try {
        await faqManager.delete(id);
        await loadFAQs();
      } catch (error) {
        console.error('Error deleting FAQ:', error);
        alert('حدث خطأ أثناء حذف السؤال');
      }
    }
  };

  const handleMarkAsRead = async (id: string) => {
    try {
      await contactManager.markAsRead(id);
      await loadMessages();
    } catch (error) {
      console.error('Error marking message as read:', error);
    }
  };

  const handleDeleteMessage = async (id: string) => {
    if (window.confirm('هل أنت متأكد من حذف هذه الرسالة؟')) {
      try {
        await contactManager.delete(id);
        await loadMessages();
      } catch (error) {
        console.error('Error deleting message:', error);
        alert('حدث خطأ أثناء حذف الرسالة');
      }
    }
  };

  const handleSignOut = async () => {
    await signOut();
    navigate('/admin/login');
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>, bucket: string) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setSaving(true);
    try {
      const url = await uploadImage(file, bucket, 'uploads');
      if (url) {
        if (activeTab === 'projects') {
          setProjectForm({ ...projectForm, image: url });
        } else if (activeTab === 'gallery') {
          setGalleryForm({ ...galleryForm, image: url });
        }
      }
    } catch (error) {
      console.error('Error uploading image:', error);
      alert('حدث خطأ أثناء رفع الصورة');
    }
    setSaving(false);
  };

  const contentSections = [
    { id: 'company', title: 'معلومات الشركة' },
    { id: 'hero', title: 'قسم البداية' },
    { id: 'why_choose', title: 'لماذا تختارنا' },
    { id: 'contact', title: 'معلومات التواصل' },
    { id: 'footer', title: 'الفوتر' }
  ];

  const currentSectionContent = Object.values(content).filter(item => item.section === activeSection);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-[#3b82f6] border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-gray-600">جاري التحميل...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-[#1e3a8a] text-white shadow-lg">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <LayoutDashboard size={32} />
              <div>
                <h1 className="text-2xl font-bold">لوحة التحكم</h1>
                <p className="text-white/70 text-sm">إدارة محتوى الموقع</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              {saved && (
                <div className="flex items-center gap-2 bg-green-500 px-4 py-2 rounded-lg">
                  <Check size={18} />
                  <span>تم الحفظ</span>
                </div>
              )}
              <button
                onClick={handleSignOut}
                className="flex items-center gap-2 bg-white/10 hover:bg-white/20 px-4 py-2 rounded-lg transition-colors"
              >
                <LogOut size={20} />
                <span>تسجيل الخروج</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Tabs */}
        <div className="flex flex-wrap gap-2 mb-6">
          <button
            onClick={() => setActiveTab('content')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
              activeTab === 'content'
                ? 'bg-[#3b82f6] text-white'
                : 'bg-white text-gray-700 hover:bg-gray-100'
            }`}
          >
            <FileText size={18} />
            <span>المحتوى</span>
          </button>
          <button
            onClick={() => setActiveTab('projects')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
              activeTab === 'projects'
                ? 'bg-[#3b82f6] text-white'
                : 'bg-white text-gray-700 hover:bg-gray-100'
            }`}
          >
            <ImageIcon size={18} />
            <span>المشاريع</span>
          </button>
          <button
            onClick={() => setActiveTab('services')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
              activeTab === 'services'
                ? 'bg-[#3b82f6] text-white'
                : 'bg-white text-gray-700 hover:bg-gray-100'
            }`}
          >
            <Layers size={18} />
            <span>الخدمات</span>
          </button>
          <button
            onClick={() => setActiveTab('gallery')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
              activeTab === 'gallery'
                ? 'bg-[#3b82f6] text-white'
                : 'bg-white text-gray-700 hover:bg-gray-100'
            }`}
          >
            <ImageIcon size={18} />
            <span>المعرض</span>
          </button>
          <button
            onClick={() => setActiveTab('faq')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
              activeTab === 'faq'
                ? 'bg-[#3b82f6] text-white'
                : 'bg-white text-gray-700 hover:bg-gray-100'
            }`}
          >
            <HelpCircle size={18} />
            <span>الأسئلة الشائعة</span>
          </button>
          <button
            onClick={() => setActiveTab('messages')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
              activeTab === 'messages'
                ? 'bg-[#3b82f6] text-white'
                : 'bg-white text-gray-700 hover:bg-gray-100'
            }`}
          >
            <Mail size={18} />
            <span>الرسائل ({messages.filter(m => !m.is_read).length})</span>
          </button>
        </div>

        {/* Content Tab */}
        {activeTab === 'content' && (
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-800">إدارة المحتوى</h2>
              <button
                onClick={handleSaveContent}
                disabled={saving}
                className="flex items-center gap-2 bg-[#3b82f6] text-white px-4 py-2 rounded-lg hover:bg-[#1d4ed8] transition-colors disabled:opacity-50"
              >
                <Save size={20} />
                <span>{saving ? 'جاري الحفظ...' : 'حفظ التغييرات'}</span>
              </button>
            </div>

            {/* Section Selector */}
            <div className="flex flex-wrap gap-2 mb-6">
              {contentSections.map(section => (
                <button
                  key={section.id}
                  onClick={() => setActiveSection(section.id)}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                    activeSection === section.id
                      ? 'bg-[#3b82f6] text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {section.title}
                </button>
              ))}
            </div>

            {/* Content Form */}
            <div className="space-y-6">
              {currentSectionContent.map(item => (
                <div key={item.id}>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {item.description || item.content_key}
                  </label>
                  {item.content_type === 'text' ? (
                    <textarea
                      value={item.content_value}
                      onChange={(e) => setContent({
                        ...content,
                        [item.content_key]: { ...item, content_value: e.target.value }
                      })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#3b82f6] focus:border-transparent outline-none"
                      rows={item.content_key.includes('paragraph') ? 4 : 2}
                    />
                  ) : (
                    <input
                      type={item.content_type === 'image' ? 'url' : 'text'}
                      value={item.content_value}
                      onChange={(e) => setContent({
                        ...content,
                        [item.content_key]: { ...item, content_value: e.target.value }
                      })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#3b82f6] focus:border-transparent outline-none"
                      placeholder={item.content_type === 'image' ? 'https://example.com/image.jpg' : ''}
                    />
                  )}
                  {item.content_type === 'image' && item.content_value && (
                    <div className="mt-2">
                      <img
                        src={item.content_value}
                        alt="معاينة"
                        className="w-32 h-32 object-cover rounded-lg"
                        onError={() => setContent({
                          ...content,
                          [item.content_key]: { ...item, content_value: '' }
                        })}
                      />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Projects Tab */}
        {activeTab === 'projects' && (
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-800">إدارة المشاريع</h2>
              <button
                onClick={() => {
                  setEditingProject(null);
                  setProjectForm({ title: '', description: '', image: '', link: '', display_order: 0, is_active: true });
                }}
                className="flex items-center gap-2 bg-[#3b82f6] text-white px-4 py-2 rounded-lg hover:bg-[#1d4ed8] transition-colors"
              >
                <Plus size={20} />
                <span>إضافة مشروع</span>
              </button>
            </div>

            {/* Project Form */}
            {(editingProject || projectForm.title) && (
              <form onSubmit={handleProjectSubmit} className="mb-6 p-6 bg-gray-50 rounded-lg">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">العنوان</label>
                    <input
                      type="text"
                      value={projectForm.title || ''}
                      onChange={(e) => setProjectForm({ ...projectForm, title: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">الرابط</label>
                    <input
                      type="text"
                      value={projectForm.link || ''}
                      onChange={(e) => setProjectForm({ ...projectForm, link: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                      required
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">الوصف</label>
                    <textarea
                      value={projectForm.description || ''}
                      onChange={(e) => setProjectForm({ ...projectForm, description: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                      rows={3}
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">الصورة</label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={projectForm.image || ''}
                        onChange={(e) => setProjectForm({ ...projectForm, image: e.target.value })}
                        className="flex-1 px-4 py-3 border border-gray-300 rounded-lg"
                        placeholder="رابط الصورة"
                      />
                      <label className="flex items-center gap-2 bg-gray-200 hover:bg-gray-300 px-4 py-3 rounded-lg cursor-pointer">
                        <Upload size={18} />
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => handleImageUpload(e, 'project-images')}
                          className="hidden"
                        />
                      </label>
                    </div>
                    {projectForm.image && (
                      <img src={projectForm.image} alt="معاينة" className="w-20 h-20 object-cover rounded-lg mt-2" />
                    )}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">الترتيب</label>
                    <input
                      type="number"
                      value={projectForm.display_order || 0}
                      onChange={(e) => setProjectForm({ ...projectForm, display_order: parseInt(e.target.value) })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                    />
                  </div>
                </div>
                <div className="flex gap-2 mt-4">
                  <button
                    type="submit"
                    disabled={saving}
                    className="flex items-center gap-2 bg-[#3b82f6] text-white px-4 py-2 rounded-lg hover:bg-[#1d4ed8] transition-colors disabled:opacity-50"
                  >
                    <Save size={18} />
                    <span>{saving ? 'جاري الحفظ...' : 'حفظ'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setEditingProject(null);
                      setProjectForm({});
                    }}
                    className="flex items-center gap-2 bg-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-400 transition-colors"
                  >
                    <X size={18} />
                    <span>إلغاء</span>
                  </button>
                </div>
              </form>
            )}

            {/* Projects List */}
            <div className="space-y-4">
              {projects.map(project => (
                <div key={project.id} className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg">
                  {project.image && (
                    <img src={project.image} alt={project.title} className="w-16 h-16 object-cover rounded-lg" />
                  )}
                  <div className="flex-1">
                    <h3 className="font-bold">{project.title}</h3>
                    <p className="text-sm text-gray-600">{project.description}</p>
                    <span className={`text-xs px-2 py-1 rounded ${project.is_active ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                      {project.is_active ? 'نشط' : 'غير نشط'}
                    </span>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => {
                        setEditingProject(project);
                        setProjectForm(project);
                      }}
                      className="p-2 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200"
                    >
                      <Edit size={18} />
                    </button>
                    <button
                      onClick={() => handleDeleteProject(project.id)}
                      className="p-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Services Tab */}
        {activeTab === 'services' && (
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-800">إدارة الخدمات</h2>
              <button
                onClick={() => {
                  setEditingService(null);
                  setServiceForm({ title: '', description: '', icon: '', display_order: 0, is_active: true });
                }}
                className="flex items-center gap-2 bg-[#3b82f6] text-white px-4 py-2 rounded-lg hover:bg-[#1d4ed8] transition-colors"
              >
                <Plus size={20} />
                <span>إضافة خدمة</span>
              </button>
            </div>

            {/* Service Form */}
            {(editingService || serviceForm.title) && (
              <form onSubmit={handleServiceSubmit} className="mb-6 p-6 bg-gray-50 rounded-lg">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">العنوان</label>
                    <input
                      type="text"
                      value={serviceForm.title || ''}
                      onChange={(e) => setServiceForm({ ...serviceForm, title: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">الأيقونة (اسم أيقونة Lucide)</label>
                    <input
                      type="text"
                      value={serviceForm.icon || ''}
                      onChange={(e) => setServiceForm({ ...serviceForm, icon: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                      placeholder="umbrella, shield, building..."
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">الوصف</label>
                    <textarea
                      value={serviceForm.description || ''}
                      onChange={(e) => setServiceForm({ ...serviceForm, description: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                      rows={3}
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">الترتيب</label>
                    <input
                      type="number"
                      value={serviceForm.display_order || 0}
                      onChange={(e) => setServiceForm({ ...serviceForm, display_order: parseInt(e.target.value) })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                    />
                  </div>
                </div>
                <div className="flex gap-2 mt-4">
                  <button
                    type="submit"
                    disabled={saving}
                    className="flex items-center gap-2 bg-[#3b82f6] text-white px-4 py-2 rounded-lg hover:bg-[#1d4ed8] transition-colors disabled:opacity-50"
                  >
                    <Save size={18} />
                    <span>{saving ? 'جاري الحفظ...' : 'حفظ'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setEditingService(null);
                      setServiceForm({});
                    }}
                    className="flex items-center gap-2 bg-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-400 transition-colors"
                  >
                    <X size={18} />
                    <span>إلغاء</span>
                  </button>
                </div>
              </form>
            )}

            {/* Services List */}
            <div className="space-y-4">
              {services.map(service => (
                <div key={service.id} className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg">
                  <div className="flex-1">
                    <h3 className="font-bold">{service.title}</h3>
                    <p className="text-sm text-gray-600">{service.description}</p>
                    <span className={`text-xs px-2 py-1 rounded ${service.is_active ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                      {service.is_active ? 'نشط' : 'غير نشط'}
                    </span>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => {
                        setEditingService(service);
                        setServiceForm(service);
                      }}
                      className="p-2 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200"
                    >
                      <Edit size={18} />
                    </button>
                    <button
                      onClick={() => handleDeleteService(service.id)}
                      className="p-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Gallery Tab */}
        {activeTab === 'gallery' && (
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-800">إدارة المعرض</h2>
              <button
                onClick={() => {
                  setEditingGalleryItem(null);
                  setGalleryForm({ title: '', image: '', category: '', display_order: 0, is_active: true });
                }}
                className="flex items-center gap-2 bg-[#3b82f6] text-white px-4 py-2 rounded-lg hover:bg-[#1d4ed8] transition-colors"
              >
                <Plus size={20} />
                <span>إضافة صورة</span>
              </button>
            </div>

            {/* Gallery Form */}
            {(editingGalleryItem || galleryForm.image) && (
              <form onSubmit={handleGallerySubmit} className="mb-6 p-6 bg-gray-50 rounded-lg">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">العنوان</label>
                    <input
                      type="text"
                      value={galleryForm.title || ''}
                      onChange={(e) => setGalleryForm({ ...galleryForm, title: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">التصنيف</label>
                    <input
                      type="text"
                      value={galleryForm.category || ''}
                      onChange={(e) => setGalleryForm({ ...galleryForm, category: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">الصورة</label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={galleryForm.image || ''}
                        onChange={(e) => setGalleryForm({ ...galleryForm, image: e.target.value })}
                        className="flex-1 px-4 py-3 border border-gray-300 rounded-lg"
                        placeholder="رابط الصورة"
                        required
                      />
                      <label className="flex items-center gap-2 bg-gray-200 hover:bg-gray-300 px-4 py-3 rounded-lg cursor-pointer">
                        <Upload size={18} />
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => handleImageUpload(e, 'gallery-images')}
                          className="hidden"
                        />
                      </label>
                    </div>
                    {galleryForm.image && (
                      <img src={galleryForm.image} alt="معاينة" className="w-20 h-20 object-cover rounded-lg mt-2" />
                    )}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">الترتيب</label>
                    <input
                      type="number"
                      value={galleryForm.display_order || 0}
                      onChange={(e) => setGalleryForm({ ...galleryForm, display_order: parseInt(e.target.value) })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                    />
                  </div>
                </div>
                <div className="flex gap-2 mt-4">
                  <button
                    type="submit"
                    disabled={saving}
                    className="flex items-center gap-2 bg-[#3b82f6] text-white px-4 py-2 rounded-lg hover:bg-[#1d4ed8] transition-colors disabled:opacity-50"
                  >
                    <Save size={18} />
                    <span>{saving ? 'جاري الحفظ...' : 'حفظ'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setEditingGalleryItem(null);
                      setGalleryForm({});
                    }}
                    className="flex items-center gap-2 bg-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-400 transition-colors"
                  >
                    <X size={18} />
                    <span>إلغاء</span>
                  </button>
                </div>
              </form>
            )}

            {/* Gallery Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {gallery.map(item => (
                <div key={item.id} className="relative group">
                  <img src={item.image} alt={item.title || ''} className="w-full h-40 object-cover rounded-lg" />
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg flex items-center justify-center gap-2">
                    <button
                      onClick={() => {
                        setEditingGalleryItem(item);
                        setGalleryForm(item);
                      }}
                      className="p-2 bg-white text-blue-600 rounded-lg hover:bg-gray-100"
                    >
                      <Edit size={18} />
                    </button>
                    <button
                      onClick={() => handleDeleteGalleryItem(item.id)}
                      className="p-2 bg-white text-red-600 rounded-lg hover:bg-gray-100"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                  {!item.is_active && (
                    <div className="absolute top-2 right-2 bg-red-500 text-white text-xs px-2 py-1 rounded">غير نشط</div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* FAQ Tab */}
        {activeTab === 'faq' && (
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-800">إدارة الأسئلة الشائعة</h2>
              <button
                onClick={() => {
                  setEditingFaq(null);
                  setFaqForm({ question: '', answer: '', display_order: 0, is_active: true });
                }}
                className="flex items-center gap-2 bg-[#3b82f6] text-white px-4 py-2 rounded-lg hover:bg-[#1d4ed8] transition-colors"
              >
                <Plus size={20} />
                <span>إضافة سؤال</span>
              </button>
            </div>

            {/* FAQ Form */}
            {(editingFaq || faqForm.question) && (
              <form onSubmit={handleFaqSubmit} className="mb-6 p-6 bg-gray-50 rounded-lg">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">السؤال</label>
                    <input
                      type="text"
                      value={faqForm.question || ''}
                      onChange={(e) => setFaqForm({ ...faqForm, question: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">الإجابة</label>
                    <textarea
                      value={faqForm.answer || ''}
                      onChange={(e) => setFaqForm({ ...faqForm, answer: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                      rows={4}
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">الترتيب</label>
                    <input
                      type="number"
                      value={faqForm.display_order || 0}
                      onChange={(e) => setFaqForm({ ...faqForm, display_order: parseInt(e.target.value) })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                    />
                  </div>
                </div>
                <div className="flex gap-2 mt-4">
                  <button
                    type="submit"
                    disabled={saving}
                    className="flex items-center gap-2 bg-[#3b82f6] text-white px-4 py-2 rounded-lg hover:bg-[#1d4ed8] transition-colors disabled:opacity-50"
                  >
                    <Save size={18} />
                    <span>{saving ? 'جاري الحفظ...' : 'حفظ'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setEditingFaq(null);
                      setFaqForm({});
                    }}
                    className="flex items-center gap-2 bg-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-400 transition-colors"
                  >
                    <X size={18} />
                    <span>إلغاء</span>
                  </button>
                </div>
              </form>
            )}

            {/* FAQ List */}
            <div className="space-y-4">
              {faqs.map(faq => (
                <div key={faq.id} className="p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="font-bold">{faq.question}</h3>
                      <p className="text-sm text-gray-600 mt-2">{faq.answer}</p>
                      <span className={`text-xs px-2 py-1 rounded mt-2 inline-block ${faq.is_active ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                        {faq.is_active ? 'نشط' : 'غير نشط'}
                      </span>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => {
                          setEditingFaq(faq);
                          setFaqForm(faq);
                        }}
                        className="p-2 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200"
                      >
                        <Edit size={18} />
                      </button>
                      <button
                        onClick={() => handleDeleteFaq(faq.id)}
                        className="p-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Messages Tab */}
        {activeTab === 'messages' && (
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">الرسائل الواردة</h2>
            
            {messages.length === 0 ? (
              <div className="text-center py-12 text-gray-500">
                <Mail size={48} className="mx-auto mb-4 text-gray-400" />
                <p>لا توجد رسائل</p>
              </div>
            ) : (
              <div className="space-y-4">
                {messages.map(message => (
                  <div key={message.id} className={`p-4 rounded-lg ${message.is_read ? 'bg-gray-50' : 'bg-blue-50 border-2 border-blue-200'}`}>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <h3 className="font-bold">{message.name}</h3>
                          {!message.is_read && (
                            <span className="bg-blue-500 text-white text-xs px-2 py-1 rounded">جديد</span>
                          )}
                        </div>
                        {message.email && <p className="text-sm text-gray-600">{message.email}</p>}
                        {message.phone && <p className="text-sm text-gray-600">{message.phone}</p>}
                        <p className="mt-2">{message.message}</p>
                        <p className="text-xs text-gray-400 mt-2">
                          {new Date(message.created_at).toLocaleString('ar-SA')}
                        </p>
                      </div>
                      <div className="flex gap-2">
                        {!message.is_read && (
                          <button
                            onClick={() => handleMarkAsRead(message.id)}
                            className="p-2 bg-green-100 text-green-600 rounded-lg hover:bg-green-200"
                            title="تعليم كمقروء"
                          >
                            <Check size={18} />
                          </button>
                        )}
                        <button
                          onClick={() => handleDeleteMessage(message.id)}
                          className="p-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
