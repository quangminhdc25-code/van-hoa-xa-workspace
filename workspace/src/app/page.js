"use client"
import { useState, useEffect, useRef } from 'react';

const Icons = {
  pdf: <svg className="w-5 h-5 text-red-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5"><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z"></path></svg>,
  book: <svg className="w-5 h-5 text-indigo-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5"><path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477-4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path></svg>,
  kanban: <svg className="w-6 h-6 text-orange-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5"><path strokeLinecap="round" strokeLinejoin="round" d="M9 17.25v1.007a3 3 0 01-.879 2.122L7.5 21h9l-.621-.621A3 3 0 0115 18.257V17.25m6-12V15a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 15V5.25m18 0A2.25 2.25 0 0018.75 3H5.25A2.25 2.25 0 003 5.25m18 0V12a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 12V5.25"></path></svg>,
  edit: <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"></path></svg>,
  delete: <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>,
  search: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>,
  add: <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4"></path></svg>,
  logout: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"></path></svg>,
  user: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5"><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z"></path></svg>,
  lock: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5"><path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z"></path></svg>,
  check: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7"></path></svg>,
  warning: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path></svg>,
  maximize: <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4"></path></svg>,
  minimize: <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M9 4v4m0 0H5m4 0L4 3m11 1v4m0 0h4m-4 0l5-5M9 20v-4m0 0H5m4 0l-5 5m11-1v-4m0 0h4m-4 0l5-5"></path></svg>,
  cloud: <svg className="w-5 h-5 md:w-5 md:h-5 text-blue-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z"></path></svg>,
  sync: <svg className="w-5 h-5 md:w-4 md:h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path></svg>
};

// === GOOGLE CLOUD CREDENTIALS ===
const GOOGLE_CLIENT_ID = "635588882865-qsk3jgfs573990jjl5crcfcjvg8p840v.apps.googleusercontent.com"; 
const DRIVE_SCOPES = "https://www.googleapis.com/auth/drive.file";

const createEmptyWorkspace = (title, subtitle, hideProgress = false, hideKanban = false) => ({
  title, subtitle, layout: hideKanban ? "document_only" : "hybrid", hideProgress,
  stages: [], kanbanTasks: []
});

const initialCustomMenus = [{ id: 'vb_cho_1', title: 'Văn bản chờ xử lý' }];

const initialWorkspaceData = {
  tinh_1: createEmptyWorkspace("Công việc UB Tỉnh 1", "Quản lý văn bản chỉ đạo tuyến Tỉnh"),
  tinh_2: createEmptyWorkspace("Công việc UB Tỉnh 2", "Chương trình mục tiêu quốc gia"),
  so_1: createEmptyWorkspace("Công việc Sở 1", "Kế hoạch thanh tra chuyên ngành"),
  so_2: createEmptyWorkspace("Công việc Sở 2", "Thi đua khen thưởng"),
  xa_hcsn: createEmptyWorkspace("Điều tra Hành chính Sự nghiệp", "Hồ sơ nghiệp vụ và dữ liệu thống kê"),
  xa_cungrung: createEmptyWorkspace("Kế hoạch Cúng Rừng 2026", "Chiến dịch bảo tồn văn hoá phi vật thể"),
  vb_cho_1: createEmptyWorkspace("Văn bản chờ xử lý", "Khu vực lưu trữ và phân loại văn bản mới", true, true) 
};

export default function Home() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loginForm, setLoginForm] = useState({ username: '', password: '' });
  
  const [activeMenu, setActiveMenu] = useState('xa_cungrung'); 
  const [workspaceState, setWorkspaceState] = useState(initialWorkspaceData);
  const [customMenus, setCustomMenus] = useState(initialCustomMenus); 
  
  // === STATE MỚI: QUẢN LÝ DROPDOWN TRÊN ĐIỆN THOẠI ===
  const [openDropdown, setOpenDropdown] = useState(null);

  const [openStage, setOpenStage] = useState(1);
  const [selectedDoc, setSelectedDoc] = useState(null); 
  const [showKanban, setShowKanban] = useState(true);
  const [searchQuery, setSearchQuery] = useState(''); 
  const [selectedTag, setSelectedTag] = useState('All'); 

  const [sidebarWidth, setSidebarWidth] = useState(380);
  const [isResizing, setIsResizing] = useState(false);
  const sidebarRef = useRef(null);

  const [isFullscreen, setIsFullscreen] = useState(false);

  const [draggedTask, setDraggedTask] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);

  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [taskModalMode, setTaskModalMode] = useState('add');
  const [taskForm, setTaskForm] = useState({ id: null, title: '', assignee: '', tag: 'Hành chính' });

  const [isDocModalOpen, setIsDocModalOpen] = useState(false);
  const [docModalMode, setDocModalMode] = useState('add');
  const [docForm, setDocForm] = useState({ id: null, title: '', stageId: null });

  const [isStageModalOpen, setIsStageModalOpen] = useState(false);
  const [stageForm, setStageForm] = useState({ name: '' });

  const [isMenuModalOpen, setIsMenuModalOpen] = useState(false);
  const [menuModalMode, setMenuModalMode] = useState('add');
  const [menuForm, setMenuForm] = useState({ id: null, title: '' });

  const [gapiToken, setGapiToken] = useState(null);
  const [isSyncing, setIsSyncing] = useState(false);
  const [lastSyncTime, setLastSyncTime] = useState(null);

  const [toast, setToast] = useState({ show: false, message: '', type: 'success' });
  
  const showToast = (message, type = 'success') => {
    setToast({ show: true, message, type });
    setTimeout(() => setToast({ show: false, message: '', type: 'success' }), 3000);
  };

  // Đóng Menu Dropdown khi click ra ngoài
  useEffect(() => {
    const handleOutsideClick = (e) => {
        if (!e.target.closest('.nav-dropdown-container')) {
            setOpenDropdown(null);
        }
    };
    window.addEventListener('click', handleOutsideClick);
    return () => window.removeEventListener('click', handleOutsideClick);
  }, []);

  const toggleDropdown = (menuId, e) => {
      e.stopPropagation();
      setOpenDropdown(openDropdown === menuId ? null : menuId);
  };

  const handleSelectMenu = (menuId) => {
      setActiveMenu(menuId);
      setOpenDropdown(null); // Đóng menu sau khi chọn
  };

  useEffect(() => {
    const loadGoogleScript = () => {
      if (window.google) return; 
      const script = document.createElement("script");
      script.src = "https://accounts.google.com/gsi/client";
      script.async = true;
      script.defer = true;
      document.body.appendChild(script);
    };
    loadGoogleScript();

    const savedAuth = localStorage.getItem('vhxh_auth');
    if (savedAuth === 'true') setIsLoggedIn(true);

    const savedData = localStorage.getItem('vhxh_workspace_data_v9'); 
    const savedMenus = localStorage.getItem('vhxh_custom_menus_v9');

    if (savedData) {
      try { setWorkspaceState(JSON.parse(savedData)); } catch (e) { console.error(e); }
    } else {
       const seedData = { ...initialWorkspaceData };
       seedData.xa_cungrung.stages = [{ id: 1, name: "Tài liệu đính kèm chiến dịch", docs: [] }];
       seedData.xa_cungrung.kanbanTasks = [{ id: 't1', title: 'Dự thảo tờ trình xin kinh phí', status: 'todo', tag: 'Chung', tagColor: 'text-blue-600 bg-blue-50 border-blue-100', assignee: 'Đ/c Minh', type: 'Chưa đính kèm', fileUrl: null, fileName: '' }];
       setWorkspaceState(seedData);
    }

    if (savedMenus) {
        try { setCustomMenus(JSON.parse(savedMenus)); } catch(e) { console.error(e); }
    }

    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (isLoaded) { 
      try { 
        localStorage.setItem('vhxh_workspace_data_v9', JSON.stringify(workspaceState)); 
        localStorage.setItem('vhxh_custom_menus_v9', JSON.stringify(customMenus));
      } 
      catch (e) { showToast('Cảnh báo: Bộ nhớ cục bộ đã đầy. Hãy Backup lên Drive!', 'error'); }
    }
  }, [workspaceState, customMenus, isLoaded]);

  const handleLogin = (e) => { 
    e.preventDefault(); 
    if (loginForm.username && loginForm.password) { 
      setIsLoggedIn(true); 
      localStorage.setItem('vhxh_auth', 'true'); 
      showToast('Đăng nhập thành công!', 'success'); 
    } 
  };
  
  const handleLogout = () => { 
    setIsLoggedIn(false); 
    localStorage.removeItem('vhxh_auth'); 
    setLoginForm({ username: '', password: '' }); 
  };

  const handleGoogleAuth = (action) => {
    if (!window.google) {
      showToast("Đang tải thư viện Google, vui lòng thử lại sau giây lát...", "error");
      return;
    }
    const tokenClient = window.google.accounts.oauth2.initTokenClient({
      client_id: GOOGLE_CLIENT_ID,
      scope: DRIVE_SCOPES,
      callback: (response) => {
        if (response.error !== undefined) { throw (response); }
        setGapiToken(response.access_token);
        if (action === 'backup') performDriveBackup(response.access_token);
        if (action === 'restore') performDriveRestore(response.access_token);
      },
    });

    if (gapiToken === null) { tokenClient.requestAccessToken({prompt: 'consent'}); } 
    else { tokenClient.requestAccessToken({prompt: ''}); }
  };

  const performDriveBackup = async (token) => {
    setIsSyncing(true);
    try {
      const folderName = '100. Sao lưu Hệ thống Xã';
      let targetFolderId = null;

      const searchFolderRes = await fetch(`https://www.googleapis.com/drive/v3/files?q=mimeType='application/vnd.google-apps.folder' and name='${folderName}' and trashed=false&fields=files(id,name)`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const searchFolderData = await searchFolderRes.json();

      if (searchFolderData.files && searchFolderData.files.length > 0) {
        targetFolderId = searchFolderData.files[0].id;
      } else {
        const createFolderRes = await fetch('https://www.googleapis.com/drive/v3/files', {
          method: 'POST',
          headers: { 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json' },
          body: JSON.stringify({ name: folderName, mimeType: 'application/vnd.google-apps.folder' })
        });
        const createFolderData = await createFolderRes.json();
        targetFolderId = createFolderData.id;
      }

      const dataToExport = { workspaceState, customMenus, exportDate: new Date().toISOString() };
      const fileContent = JSON.stringify(dataToExport);
      
      const fileMetadata = { 
        name: 'QuanLyKhongGianXa_Backup.json', 
        mimeType: 'application/json',
        parents: [targetFolderId] 
      };
      
      const boundary = '-------314159265358979323846';
      const delimiter = "\r\n--" + boundary + "\r\n";
      const close_delim = "\r\n--" + boundary + "--";
      
      const multipartRequestBody = delimiter + 'Content-Type: application/json\r\n\r\n' + JSON.stringify(fileMetadata) + delimiter + 'Content-Type: application/json\r\n\r\n' + fileContent + close_delim;

      const res = await fetch('https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart', {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${token}`, 'Content-Type': `multipart/related; boundary=${boundary}` },
        body: multipartRequestBody
      });
      
      if(res.ok) {
        setLastSyncTime(new Date().toLocaleTimeString());
        showToast(`Đã lưu bản sao lưu vào thư mục: ${folderName}`, 'success');
      } else { throw new Error('Upload failed'); }
    } catch (e) {
      console.error(e);
      showToast('Lỗi khi tải lên Drive. Hãy kiểm tra lại kết nối.', 'error');
    }
    setIsSyncing(false);
  };

  const performDriveRestore = async (token) => {
    setIsSyncing(true);
    try {
      const searchRes = await fetch(`https://www.googleapis.com/drive/v3/files?q=name='QuanLyKhongGianXa_Backup.json' and trashed=false&orderBy=createdTime desc&pageSize=1`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const searchData = await searchRes.json();
      
      if(searchData.files && searchData.files.length > 0) {
        const fileId = searchData.files[0].id;
        const fileRes = await fetch(`https://www.googleapis.com/drive/v3/files/${fileId}?alt=media`, {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        const importedData = await fileRes.json();
        
        if(importedData.workspaceState && importedData.customMenus) {
          setWorkspaceState(importedData.workspaceState);
          setCustomMenus(importedData.customMenus);
          setLastSyncTime(new Date().toLocaleTimeString());
          showToast('Phục hồi dữ liệu từ Drive thành công!', 'success');
        } else { showToast('File backup trên Drive bị hỏng', 'error'); }
      } else { showToast('Không tìm thấy bản sao lưu nào trên Drive của bạn', 'error'); }
    } catch(e) { showToast('Lỗi khi tải dữ liệu từ Drive', 'error'); }
    setIsSyncing(false);
  };

  const updateDocInState = (updatedDoc) => {
    setWorkspaceState(prevState => {
      const menuData = { ...prevState[activeMenu] };
      if (menuData.kanbanTasks) { menuData.kanbanTasks = menuData.kanbanTasks.map(t => t.id === updatedDoc.id ? updatedDoc : t); }
      if (menuData.stages) { menuData.stages = menuData.stages.map(stage => ({ ...stage, docs: stage.docs.map(d => d.id === updatedDoc.id ? updatedDoc : d) })); }
      return { ...prevState, [activeMenu]: menuData };
    });
    setSelectedDoc(updatedDoc);
  };

  const handleDragStart = (e, task) => { setDraggedTask(task); setTimeout(() => { e.target.classList.add('opacity-40', 'scale-95'); }, 0); };
  const handleDragEnd = (e) => { e.target.classList.remove('opacity-40', 'scale-95'); setDraggedTask(null); };
  const handleDragOver = (e) => { e.preventDefault(); };
  const handleDrop = (e, targetStatus) => {
    e.preventDefault();
    if (draggedTask && draggedTask.status !== targetStatus) {
      setWorkspaceState(prevState => {
        const menuData = { ...prevState[activeMenu] };
        menuData.kanbanTasks = menuData.kanbanTasks.map(task => task.id === draggedTask.id ? { ...task, status: targetStatus } : task);
        return { ...prevState, [activeMenu]: menuData };
      });
      showToast('Cập nhật trạng thái thành công', 'success');
    }
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file || !selectedDoc) return;
    if (file.type !== 'application/pdf' && !file.name.toLowerCase().endsWith('.pdf')) { showToast('Chỉ hỗ trợ file PDF.', 'error'); return; }
    if (file.size > 3 * 1024 * 1024) { showToast('Dung lượng file phải nhỏ hơn 3MB.', 'error'); return; }

    setIsUploading(true); setUploadProgress(0);
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = reader.result;
      let progress = 0;
      const interval = setInterval(() => {
        progress += 25; setUploadProgress(progress);
        if (progress >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            const updatedTask = { ...selectedDoc, fileUrl: base64String, type: 'PDF', iconType: 'pdf', fileName: file.name };
            updateDocInState(updatedTask);
            setIsUploading(false);
            showToast('Tải tài liệu lên thành công!', 'success');
          }, 300);
        }
      }, 200);
    };
    reader.readAsDataURL(file);
  };

  const handleDeleteFile = () => {
    if (!selectedDoc) return;
    const updatedTask = { ...selectedDoc, fileUrl: null, type: 'Chưa đính kèm', iconType: 'kanban', fileName: '' };
    updateDocInState(updatedTask);
    showToast('Đã xóa file đính kèm', 'success');
  };

  const openAddTaskModal = () => { setTaskModalMode('add'); setTaskForm({ id: null, title: '', assignee: '' }); setIsTaskModalOpen(true); };
  const openEditTaskModal = (task) => { setTaskModalMode('edit'); setTaskForm({ id: task.id, title: task.title, assignee: task.assignee }); setIsTaskModalOpen(true); };
  
  const handleSaveTask = () => {
    if (!taskForm.title.trim()) return;
    setWorkspaceState(prevState => {
      const menuData = { ...prevState[activeMenu] };
      if (!menuData.kanbanTasks) return prevState;
      if (taskModalMode === 'add') {
        const newTask = { id: 'task_' + Date.now(), title: taskForm.title, status: 'todo', tag: 'Chung', tagColor: 'text-blue-600 bg-blue-50 border-blue-100', assignee: taskForm.assignee || 'Chưa gán', type: 'Chưa đính kèm', fileUrl: null, fileName: '' };
        menuData.kanbanTasks = [...menuData.kanbanTasks, newTask];
      } else {
        menuData.kanbanTasks = menuData.kanbanTasks.map(t => t.id === taskForm.id ? { ...t, title: taskForm.title, assignee: taskForm.assignee } : t);
        if (selectedDoc && selectedDoc.id === taskForm.id) { setSelectedDoc(prev => ({ ...prev, title: taskForm.title, assignee: taskForm.assignee })); }
      }
      return { ...prevState, [activeMenu]: menuData };
    });
    setIsTaskModalOpen(false);
    showToast(taskModalMode === 'add' ? 'Thêm thẻ mới thành công' : 'Đã cập nhật thẻ', 'success');
  };

  const handleDeleteTaskInline = (e, taskId) => {
    e.stopPropagation();
    if (!window.confirm("Bạn có chắc chắn muốn xóa thẻ công việc này?")) return;
    setWorkspaceState(prevState => {
      const menuData = { ...prevState[activeMenu] };
      if (menuData.kanbanTasks) { menuData.kanbanTasks = menuData.kanbanTasks.filter(t => t.id !== taskId); }
      return { ...prevState, [activeMenu]: menuData };
    });
    if (selectedDoc && selectedDoc.id === taskId) setSelectedDoc(null);
    showToast('Đã xóa thẻ công việc', 'success');
  };

  const handleAddStage = () => {
    if (!stageForm.name.trim()) return;
    setWorkspaceState(prevState => {
      const menuData = { ...prevState[activeMenu] };
      const newStage = { id: 'stage_' + Date.now(), name: stageForm.name, docs: [] };
      menuData.stages = [...(menuData.stages || []), newStage];
      return { ...prevState, [activeMenu]: menuData };
    });
    setIsStageModalOpen(false);
    setStageForm({ name: '' });
    showToast('Thêm nhóm tài liệu thành công', 'success');
  };

  const handleDeleteStage = (e, stageId) => {
     e.stopPropagation();
     if (!window.confirm("Xóa nhóm này sẽ xóa toàn bộ tài liệu bên trong. Bạn có chắc chắn?")) return;
     setWorkspaceState(prevState => {
        const menuData = { ...prevState[activeMenu] };
        menuData.stages = menuData.stages.filter(s => s.id !== stageId);
        return { ...prevState, [activeMenu]: menuData };
     });
     showToast('Đã xóa nhóm tài liệu', 'success');
  };

  const openAddDocModal = (stageId) => { setDocModalMode('add'); setDocForm({ id: null, title: '', stageId }); setIsDocModalOpen(true); };
  const openEditDocModal = (doc, stageId) => { setDocModalMode('edit'); setDocForm({ id: doc.id, title: doc.title, stageId }); setIsDocModalOpen(true); };
  
  const handleSaveDoc = () => {
    if (!docForm.title.trim()) return;
    setWorkspaceState(prevState => {
      const menuData = { ...prevState[activeMenu] };
      if (!menuData.stages) return prevState;
      menuData.stages = menuData.stages.map(stage => {
        if (stage.id === docForm.stageId) {
          if (docModalMode === 'add') {
            const newDoc = { id: 'doc_' + Date.now(), title: docForm.title, iconType: 'pdf', source: 'Tài liệu tải lên', type: 'Chưa đính kèm', fileUrl: null, fileName: '' };
            return { ...stage, docs: [...stage.docs, newDoc] };
          } else {
            return { ...stage, docs: stage.docs.map(d => d.id === docForm.id ? { ...d, title: docForm.title } : d) };
          }
        }
        return stage;
      });
      if (selectedDoc && selectedDoc.id === docForm.id) { setSelectedDoc(prev => ({ ...prev, title: docForm.title })); }
      return { ...prevState, [activeMenu]: menuData };
    });
    setIsDocModalOpen(false);
    showToast(docModalMode === 'add' ? 'Thêm tài liệu thành công' : 'Đã cập nhật tên tài liệu', 'success');
  };

  const handleDeleteDocInline = (e, stageId, docId) => {
    e.stopPropagation();
    if (!window.confirm("Bạn có chắc chắn muốn xóa tài liệu này cùng file đính kèm?")) return;
    setWorkspaceState(prevState => {
      const menuData = { ...prevState[activeMenu] };
      if (menuData.stages) {
        menuData.stages = menuData.stages.map(stage => {
          if (stage.id === stageId) { return { ...stage, docs: stage.docs.filter(d => d.id !== docId) }; }
          return stage;
        });
      }
      return { ...prevState, [activeMenu]: menuData };
    });
    if (selectedDoc && selectedDoc.id === docId) setSelectedDoc(null);
    showToast('Đã xóa tài liệu', 'success');
  };

  const openAddMenuModal = () => { setMenuModalMode('add'); setMenuForm({ id: null, title: '' }); setIsMenuModalOpen(true); };
  const openEditMenuModal = (menu) => { setMenuModalMode('edit'); setMenuForm({ id: menu.id, title: menu.title }); setIsMenuModalOpen(true); };

  const handleSaveMenu = () => {
    if (!menuForm.title.trim()) return;
    if (menuModalMode === 'add') {
      const newMenuId = 'custom_' + Date.now();
      const newMenu = { id: newMenuId, title: menuForm.title };
      setCustomMenus([...customMenus, newMenu]);
      setWorkspaceState(prev => ({ ...prev, [newMenuId]: createEmptyWorkspace(menuForm.title, "Khu vực lưu trữ văn bản", true, true) }));
      handleSelectMenu(newMenuId);
      showToast('Đã tạo danh mục mới', 'success');
    } else {
      setCustomMenus(customMenus.map(m => m.id === menuForm.id ? { ...m, title: menuForm.title } : m));
      setWorkspaceState(prev => ({ ...prev, [menuForm.id]: { ...prev[menuForm.id], title: menuForm.title } }));
      showToast('Đã đổi tên danh mục', 'success');
    }
    setIsMenuModalOpen(false);
  };

  const handleDeleteMenu = (menuId) => {
    if(!window.confirm("Xóa danh mục này sẽ xóa TOÀN BỘ tài liệu bên trong. Bạn có chắc chắn?")) return;
    setCustomMenus(prev => prev.filter(m => m.id !== menuId));
    setWorkspaceState(prev => { const newState = { ...prev }; delete newState[menuId]; return newState; });
    if (activeMenu === menuId) handleSelectMenu('xa_cungrung');
    showToast("Đã xóa danh mục", "success");
  };

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!isResizing || !sidebarRef.current) return;
      const newWidth = e.clientX - sidebarRef.current.getBoundingClientRect().left;
      if (newWidth >= 300 && newWidth <= 800) setSidebarWidth(newWidth);
    };
    const handleMouseUp = () => setIsResizing(false);
    if (isResizing) { window.addEventListener('mousemove', handleMouseMove); window.addEventListener('mouseup', handleMouseUp); }
    return () => { window.removeEventListener('mousemove', handleMouseMove); window.removeEventListener('mouseup', handleMouseUp); };
  }, [isResizing]);

  useEffect(() => {
    setSelectedDoc(null);
    setOpenStage(1);
    setShowKanban(true);
    setSearchQuery(''); 
    setSelectedTag('All');
    setIsFullscreen(false); 
  }, [activeMenu]);

  if (!isLoaded) return <div className="h-screen w-screen bg-[#e5e7eb] flex items-center justify-center font-bold text-gray-500">Đang tải dữ liệu...</div>;

  if (!isLoggedIn) {
    return (
      <div className="h-screen w-screen bg-[url('https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe')] bg-cover bg-center flex items-center justify-center font-sans relative px-4">
        <div className="absolute inset-0 bg-black/20 backdrop-blur-sm"></div>
        {toast.show && (
          <div className={`fixed top-4 right-4 md:top-8 md:right-8 z-[1000] px-4 md:px-6 py-3 md:py-4 rounded-xl shadow-2xl flex items-center gap-3 animate-in slide-in-from-top-10 duration-300 ${toast.type === 'error' ? 'bg-red-500 text-white' : 'bg-emerald-500 text-white'}`}>
            {toast.type === 'error' ? Icons.warning : Icons.check}
            <span className="font-bold text-xs md:text-sm tracking-wide">{toast.message}</span>
          </div>
        )}
        <div className="relative bg-white/40 backdrop-blur-3xl border border-white/60 p-6 md:p-10 rounded-[24px] md:rounded-[32px] shadow-2xl w-full max-w-md animate-in zoom-in-95 duration-500">
          <div className="text-center mb-6 md:mb-8">
            <div className="w-14 h-14 md:w-16 md:h-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl shadow-inner flex items-center justify-center text-white font-bold text-xl md:text-2xl mx-auto mb-4">VH</div>
            <h1 className="text-xl md:text-2xl font-bold text-gray-900 tracking-tight">Hệ Thống Quản Lý</h1>
            <p className="text-gray-600 text-xs md:text-sm mt-1">Vui lòng đăng nhập để tiếp tục</p>
          </div>
          <form onSubmit={handleLogin} className="space-y-4 md:space-y-5">
            <div>
              <label className="block text-xs md:text-sm font-bold text-gray-700 mb-1 md:mb-1.5 ml-1">Tài khoản</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 md:pl-4 flex items-center pointer-events-none text-gray-400">{Icons.user}</div>
                <input type="text" required value={loginForm.username} onChange={(e) => setLoginForm({...loginForm, username: e.target.value})} className="w-full pl-10 md:pl-11 pr-4 py-2.5 md:py-3 bg-white/60 border border-white rounded-xl md:rounded-2xl text-gray-900 text-sm md:text-base font-medium focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none transition-all shadow-sm" placeholder="Nhập tài khoản..." />
              </div>
            </div>
            <div>
              <label className="block text-xs md:text-sm font-bold text-gray-700 mb-1 md:mb-1.5 ml-1">Mật khẩu</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 md:pl-4 flex items-center pointer-events-none text-gray-400">{Icons.lock}</div>
                <input type="password" required value={loginForm.password} onChange={(e) => setLoginForm({...loginForm, password: e.target.value})} className="w-full pl-10 md:pl-11 pr-4 py-2.5 md:py-3 bg-white/60 border border-white rounded-xl md:rounded-2xl text-gray-900 text-sm md:text-base font-medium focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none transition-all shadow-sm" placeholder="••••••••" />
              </div>
            </div>
            <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 md:py-3.5 rounded-xl md:rounded-2xl shadow-md hover:shadow-lg transition-all mt-2 text-sm md:text-base">Đăng nhập hệ thống</button>
          </form>
        </div>
      </div>
    );
  }

  const currentData = workspaceState[activeMenu] || createEmptyWorkspace("Chưa phân loại", "");

  const filteredKanbanTasks = currentData.kanbanTasks ? currentData.kanbanTasks.filter(t => {
    const matchSearch = t.title.toLowerCase().includes(searchQuery.toLowerCase()) || (t.assignee && t.assignee.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchTag = selectedTag === 'All' || t.tag === selectedTag;
    return matchSearch && matchTag;
  }) : [];

  const filteredStages = currentData.stages ? currentData.stages.map(stage => ({
    ...stage,
    docs: stage.docs.filter(d => d.title.toLowerCase().includes(searchQuery.toLowerCase()))
  })).filter(stage => stage.docs.length > 0 || stage.name.toLowerCase().includes(searchQuery.toLowerCase())) : [];

  const calculateProgress = () => {
    if (!currentData.kanbanTasks || currentData.kanbanTasks.length === 0) return 0;
    const completedTasks = currentData.kanbanTasks.filter(task => task.status === 'done').length;
    return Math.round((completedTasks / currentData.kanbanTasks.length) * 100);
  };

  const getTaskCountByStatus = (status) => {
    return currentData.kanbanTasks ? currentData.kanbanTasks.filter(task => task.status === status).length : 0;
  };

  return (
    <div className={`h-screen w-screen bg-[url('https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe')] bg-cover bg-center flex flex-col font-sans relative overflow-hidden ${isResizing ? 'select-none cursor-col-resize' : ''}`}>
      
      {/* THÔNG BÁO */}
      {toast.show && (
        <div className={`fixed top-4 right-4 md:top-8 md:right-8 z-[1000] px-4 md:px-6 py-3 md:py-4 rounded-xl shadow-2xl flex items-center gap-3 animate-in slide-in-from-top-10 duration-300 ${toast.type === 'error' ? 'bg-red-500 text-white' : 'bg-emerald-500 text-white'}`}>
          {toast.type === 'error' ? Icons.warning : Icons.check}
          <span className="font-bold text-xs md:text-sm tracking-wide">{toast.message}</span>
        </div>
      )}

      {/* NAVBAR RESPONSIVE CHỐNG VỠ */}
      <nav className="w-full bg-white/60 backdrop-blur-3xl border-b border-white/60 sticky top-0 z-50 shadow-sm">
        <div className="w-full px-3 md:px-8 py-2 md:py-3 flex flex-col xl:flex-row xl:items-center justify-between gap-2 md:gap-3 xl:gap-6 xl:h-[68px]">

          {/* HÀNG 1 (TRÊN ĐIỆN THOẠI) / CỘT TRÁI (TRÊN MÁY TÍNH) */}
          <div className="flex items-center justify-between shrink-0">
             <div className="flex items-center gap-2 md:gap-3">
                <div className="w-7 h-7 md:w-8 md:h-8 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg md:rounded-xl shadow-inner flex items-center justify-center text-white font-bold text-xs md:text-sm">VH</div>
                <span className="text-base md:text-xl font-bold text-gray-900 tracking-tight">Quản Lý Xã</span>
             </div>
             {/* Nút hành động trên điện thoại */}
             <div className="flex xl:hidden items-center gap-1.5">
                <button onClick={() => handleGoogleAuth('backup')} disabled={isSyncing} className="p-1.5 text-blue-600 bg-white/80 rounded-lg border border-white/60 shadow-sm" title="Sao lưu">
                   {isSyncing ? <div className="w-4 h-4 border-2 border-blue-500 border-t-transparent rounded-full animate-spin"></div> : Icons.cloud}
                </button>
                <button onClick={() => handleGoogleAuth('restore')} disabled={isSyncing} className="p-1.5 text-emerald-600 bg-white/80 rounded-lg border border-white/60 shadow-sm" title="Phục hồi">{Icons.sync}</button>
                <button onClick={handleLogout} className="p-1.5 text-red-600 bg-white/80 rounded-lg border border-white/60 shadow-sm" title="Đăng xuất">{Icons.logout}</button>
             </div>
          </div>

          {/* HÀNG 2 (TRÊN ĐIỆN THOẠI) / CỘT GIỮA (TRÊN MÁY TÍNH) - DANH SÁCH MENU TRÊN 1 DÒNG */}
          <div className="flex items-center xl:justify-center flex-nowrap gap-1 w-full xl:w-auto overflow-visible relative">
              
              <div className="relative shrink-0 nav-dropdown-container">
                <button onClick={(e) => toggleDropdown('tinh', e)} className={`px-2 py-1.5 md:px-4 md:py-2 rounded-lg md:rounded-xl text-[11px] md:text-sm font-semibold transition-all inline-flex items-center ${activeMenu.startsWith('tinh_') ? 'bg-white/80 text-blue-600 shadow-sm border border-white' : 'text-gray-700 hover:bg-white/50'}`}>
                  UBND Tỉnh <svg className={`w-3 h-3 md:w-4 md:h-4 ml-0.5 md:ml-1 opacity-50 transition-transform ${openDropdown === 'tinh' ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                </button>
                <div className={`absolute left-0 top-full pt-1.5 md:pt-2 w-56 md:w-64 z-[100] transition-all duration-200 origin-top ${openDropdown === 'tinh' ? 'opacity-100 visible scale-100' : 'opacity-0 invisible scale-95'}`}>
                  <div className="bg-white/95 backdrop-blur-3xl rounded-xl shadow-xl border border-white p-1.5 md:p-2 flex flex-col gap-1">
                    <button onClick={() => handleSelectMenu('tinh_1')} className={`w-full text-left px-3 py-2.5 rounded-lg text-xs md:text-sm font-semibold transition-all ${activeMenu === 'tinh_1' ? 'bg-blue-50 text-blue-700' : 'text-gray-700 hover:bg-gray-100'}`}>1. Công việc UB tỉnh 1</button>
                    <button onClick={() => handleSelectMenu('tinh_2')} className={`w-full text-left px-3 py-2.5 rounded-lg text-xs md:text-sm font-semibold transition-all ${activeMenu === 'tinh_2' ? 'bg-blue-50 text-blue-700' : 'text-gray-700 hover:bg-gray-100'}`}>2. Công việc UB tỉnh 2</button>
                  </div>
                </div>
              </div>

              <div className="relative shrink-0 nav-dropdown-container">
                <button onClick={(e) => toggleDropdown('so', e)} className={`px-2 py-1.5 md:px-4 md:py-2 rounded-lg md:rounded-xl text-[11px] md:text-sm font-semibold transition-all inline-flex items-center ${activeMenu.startsWith('so_') ? 'bg-white/80 text-blue-600 shadow-sm border border-white' : 'text-gray-700 hover:bg-white/50'}`}>
                  Cấp Sở <svg className={`w-3 h-3 md:w-4 md:h-4 ml-0.5 md:ml-1 opacity-50 transition-transform ${openDropdown === 'so' ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                </button>
                <div className={`absolute left-0 xl:left-1/2 xl:-translate-x-1/2 top-full pt-1.5 md:pt-2 w-56 md:w-64 z-[100] transition-all duration-200 origin-top ${openDropdown === 'so' ? 'opacity-100 visible scale-100' : 'opacity-0 invisible scale-95'}`}>
                  <div className="bg-white/95 backdrop-blur-3xl rounded-xl shadow-xl border border-white p-1.5 md:p-2 flex flex-col gap-1">
                    <button onClick={() => handleSelectMenu('so_1')} className={`w-full text-left px-3 py-2.5 rounded-lg text-xs md:text-sm font-semibold transition-all ${activeMenu === 'so_1' ? 'bg-blue-50 text-blue-700' : 'text-gray-700 hover:bg-gray-100'}`}>1. Công việc Sở 1</button>
                    <button onClick={() => handleSelectMenu('so_2')} className={`w-full text-left px-3 py-2.5 rounded-lg text-xs md:text-sm font-semibold transition-all ${activeMenu === 'so_2' ? 'bg-blue-50 text-blue-700' : 'text-gray-700 hover:bg-gray-100'}`}>2. Công việc Sở 2</button>
                  </div>
                </div>
              </div>

              <div className="relative shrink-0 nav-dropdown-container">
                <button onClick={(e) => toggleDropdown('xa', e)} className={`px-2 py-1.5 md:px-4 md:py-2 rounded-lg md:rounded-xl text-[11px] md:text-sm font-semibold transition-all inline-flex items-center ${activeMenu.startsWith('xa_') ? 'bg-white/80 text-blue-600 shadow-sm border border-white' : 'text-gray-700 hover:bg-white/50'}`}>
                  UBND Xã <svg className={`w-3 h-3 md:w-4 md:h-4 ml-0.5 md:ml-1 opacity-50 transition-transform ${openDropdown === 'xa' ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                </button>
                <div className={`absolute right-0 xl:left-1/2 xl:-translate-x-1/2 top-full pt-1.5 md:pt-2 w-56 md:w-64 z-[100] transition-all duration-200 origin-top ${openDropdown === 'xa' ? 'opacity-100 visible scale-100' : 'opacity-0 invisible scale-95'}`}>
                  <div className="bg-white/95 backdrop-blur-3xl rounded-xl shadow-xl border border-white p-1.5 md:p-2 flex flex-col gap-1">
                    <button onClick={() => handleSelectMenu('xa_hcsn')} className={`w-full text-left px-3 py-2.5 rounded-lg text-xs md:text-sm font-semibold transition-all ${activeMenu === 'xa_hcsn' ? 'bg-blue-50 text-blue-700' : 'text-gray-700 hover:bg-gray-100'}`}>1. Điều tra HCSN</button>
                    <button onClick={() => handleSelectMenu('xa_cungrung')} className={`w-full text-left px-3 py-2.5 rounded-lg text-xs md:text-sm font-semibold transition-all ${activeMenu === 'xa_cungrung' ? 'bg-blue-50 text-blue-700' : 'text-gray-700 hover:bg-gray-100'}`}>2. Kế hoạch cúng rừng</button>
                  </div>
                </div>
              </div>

              <div className="relative shrink-0 nav-dropdown-container">
                <button onClick={(e) => toggleDropdown('cho', e)} className={`px-2 py-1.5 md:px-4 md:py-2 rounded-lg md:rounded-xl text-[11px] md:text-sm font-semibold transition-all inline-flex items-center ${customMenus.some(m => m.id === activeMenu) ? 'bg-white/80 text-red-600 shadow-sm border border-white' : 'text-gray-700 hover:bg-white/50'}`}>
                  Văn bản chờ <svg className={`w-3 h-3 md:w-4 md:h-4 ml-0.5 md:ml-1 opacity-50 transition-transform ${openDropdown === 'cho' ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                </button>
                <div className={`absolute right-0 top-full pt-1.5 md:pt-2 w-64 md:w-72 z-[100] transition-all duration-200 origin-top ${openDropdown === 'cho' ? 'opacity-100 visible scale-100' : 'opacity-0 invisible scale-95'}`}>
                  <div className="bg-white/95 backdrop-blur-3xl rounded-xl shadow-xl border border-white p-1.5 md:p-2 flex flex-col gap-1">
                    {customMenus.map(menu => (
                      <div key={menu.id} className={`flex items-center justify-between w-full px-3 py-2.5 rounded-lg text-xs md:text-sm font-semibold transition-all group/menuitem ${activeMenu === menu.id ? 'bg-red-50 text-red-600' : 'text-gray-700 hover:bg-gray-100'}`}>
                        <span className="flex-grow cursor-pointer truncate mr-2" onClick={() => handleSelectMenu(menu.id)}>{menu.title}</span>
                        <div className="flex gap-1 opacity-100 md:opacity-0 md:group-hover/menuitem:opacity-100 transition-opacity">
                           <button onClick={(e) => { e.stopPropagation(); openEditMenuModal(menu); }} className="text-gray-400 hover:text-blue-600 bg-white shadow-sm p-1 rounded-md" title="Sửa tên">{Icons.edit}</button>
                           <button onClick={(e) => { e.stopPropagation(); handleDeleteMenu(menu.id); }} className="text-gray-400 hover:text-red-600 bg-white shadow-sm p-1 rounded-md" title="Xóa danh mục">{Icons.delete}</button>
                        </div>
                      </div>
                    ))}
                    {customMenus.length > 0 && <div className="h-px bg-gray-200 my-1"></div>}
                    <button onClick={() => { setIsMenuModalOpen(true); setMenuModalMode('add'); setMenuForm({ id: null, title: '' }); setOpenDropdown(null); }} className="w-full text-left px-3 py-2.5 rounded-lg text-xs md:text-sm font-bold text-blue-600 hover:bg-blue-50 transition-colors flex items-center gap-2">
                      {Icons.add} Thêm danh mục
                    </button>
                  </div>
                </div>
              </div>
          </div>

          {/* HÀNG 3 (TRÊN ĐIỆN THOẠI) / CỘT PHẢI (TRÊN MÁY TÍNH) - TÌM KIẾM, LỌC & NÚT DESKTOP */}
          <div className="flex items-center gap-2 xl:gap-3 shrink-0 w-full xl:w-auto">
             <select value={selectedTag} onChange={(e) => setSelectedTag(e.target.value)} className="w-[35%] xl:w-auto px-2 py-2 xl:px-4 xl:py-1.5 border border-white/60 bg-white/80 backdrop-blur-md rounded-lg xl:rounded-full text-[11px] xl:text-sm font-medium text-gray-900 focus:ring-2 focus:ring-blue-500 outline-none shadow-sm truncate">
                <option value="All">Tất cả nhãn</option>
                <option value="Hành chính">Hành chính</option>
                <option value="Nhân sự">Nhân sự</option>
                <option value="Hậu cần">Hậu cần</option>
                <option value="Hiện trường">Hiện trường</option>
                <option value="Văn bản">Văn bản</option>
             </select>

             <div className="relative w-[65%] xl:w-48">
                <div className="absolute inset-y-0 left-0 pl-2.5 flex items-center pointer-events-none text-gray-500">{Icons.search}</div>
                <input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="w-full pl-8 pr-3 py-2 xl:py-1.5 border border-white/60 bg-white/80 backdrop-blur-md rounded-lg xl:rounded-full text-[11px] xl:text-sm font-medium text-gray-900 focus:ring-2 focus:ring-blue-500 outline-none shadow-sm" placeholder="Tìm kiếm..."/>
             </div>

             {/* Chỉ hiện trên Desktop */}
             <div className="hidden xl:flex items-center gap-2 bg-white/60 px-3 py-1.5 rounded-full border border-white shadow-sm">
                <button onClick={() => handleGoogleAuth('backup')} disabled={isSyncing} className="flex items-center gap-1 p-1.5 text-blue-600 hover:bg-blue-100 rounded-lg transition-colors">
                  {isSyncing ? <div className="w-4 h-4 border-2 border-blue-500 border-t-transparent rounded-full animate-spin"></div> : Icons.cloud}
                  <span className="text-xs font-bold">Sao lưu</span>
                </button>
                <div className="w-px bg-gray-300 h-4"></div>
                <button onClick={() => handleGoogleAuth('restore')} disabled={isSyncing} className="flex items-center gap-1 p-1.5 text-emerald-600 hover:bg-emerald-100 rounded-lg transition-colors">
                  {Icons.sync}
                  <span className="text-xs font-bold">Phục hồi</span>
                </button>
             </div>
             <button onClick={handleLogout} className="hidden xl:block p-2 text-gray-600 hover:text-red-600 hover:bg-white/50 rounded-xl transition-colors" title="Đăng xuất">{Icons.logout}</button>
          </div>

        </div>
      </nav>

      {/* MASTER WORKSPACE */}
      <div className="flex-grow flex flex-col p-3 md:p-5 gap-3 md:gap-5 w-full h-full overflow-y-auto custom-scrollbar animate-in fade-in duration-500">
        
        {/* KANBAN SECTION */}
        {currentData.layout === 'hybrid' && !currentData.layout.includes('document_only') && currentData.kanbanTasks && (
          <div className={`flex flex-col flex-shrink-0 bg-white/50 backdrop-blur-3xl border border-white/60 shadow-xl rounded-[20px] md:rounded-[28px] overflow-hidden max-md:${selectedDoc ? 'hidden' : 'flex'}`}>
            <div className="flex flex-col border-b border-white/40">
                <button onClick={() => setShowKanban(!showKanban)} className="h-[60px] md:h-[68px] flex-shrink-0 px-4 md:px-8 bg-gradient-to-r from-white/60 to-transparent hover:bg-white/70 transition-colors flex justify-between items-center z-10 w-full text-left cursor-pointer">
                <div className="flex items-center gap-3 md:gap-4 flex-grow">
                    <div className="p-1.5 md:p-2 bg-orange-100 rounded-lg md:rounded-xl shadow-inner text-orange-600">{Icons.kanban}</div>
                    <div>
                    <h2 className="text-base md:text-xl font-bold text-gray-900 tracking-tight">Tiến độ công việc</h2>
                    </div>
                </div>
                <div className="flex items-center gap-2 md:gap-3">
                    <div className={`px-3 py-1.5 md:px-4 md:py-1.5 rounded-lg md:rounded-full text-[10px] md:text-xs font-bold transition-all hover:bg-blue-700 cursor-pointer ${showKanban ? 'bg-blue-600 text-white shadow-md' : 'bg-gray-200 text-gray-500 hidden'}`} onClick={(e) => { e.stopPropagation(); openAddTaskModal(); }}>
                    + Thêm thẻ
                    </div>
                    <div className={`p-1.5 md:p-2 rounded-lg md:rounded-full cursor-pointer transition-colors ${showKanban ? 'bg-gray-200/50 text-gray-600' : 'bg-white shadow-sm text-blue-600'}`}>
                    <svg className={`w-4 h-4 md:w-5 md:h-5 transition-transform duration-500 ${showKanban ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7"></path></svg>
                    </div>
                </div>
                </button>

                {!currentData.hideProgress && (
                  <div className={`px-4 md:px-8 overflow-hidden transition-all duration-500 ease-in-out ${showKanban ? 'py-3 md:py-4 max-h-[250px] md:max-h-[150px] opacity-100 border-t border-white/30' : 'max-h-0 opacity-0 py-0'}`}>
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 md:gap-6">
                          <div className="flex-grow w-full md:max-w-xl">
                              <div className="flex justify-between mb-1 md:mb-2">
                                  <span className="text-xs md:text-sm font-bold text-gray-700">Hoàn thành:</span>
                                  <span className="text-xs md:text-sm font-bold text-blue-700">{calculateProgress()}%</span>
                              </div>
                              <div className="w-full bg-gray-200 rounded-full h-2 md:h-3 shadow-inner overflow-hidden">
                                  <div className="bg-gradient-to-r from-blue-400 to-blue-600 h-2 md:h-3 rounded-full transition-all duration-1000 ease-out" style={{ width: `${calculateProgress()}%` }}></div>
                              </div>
                          </div>
                          <div className="flex flex-wrap md:flex-nowrap gap-2 md:gap-4">
                              <div className="bg-white/60 px-3 py-1.5 md:px-4 md:py-2 rounded-lg md:rounded-xl border border-white/50 shadow-sm flex items-center gap-2 md:gap-3 flex-grow justify-center">
                                  <div className="w-6 h-6 md:w-10 md:h-10 rounded-full bg-gray-100 text-gray-500 flex items-center justify-center font-bold text-xs md:text-lg">{getTaskCountByStatus('todo')}</div>
                                  <div><p className="text-[9px] md:text-[10px] uppercase font-bold text-gray-500 tracking-wider">Cần làm</p></div>
                              </div>
                              <div className="bg-white/60 px-3 py-1.5 md:px-4 md:py-2 rounded-lg md:rounded-xl border border-white/50 shadow-sm flex items-center gap-2 md:gap-3 flex-grow justify-center">
                                  <div className="w-6 h-6 md:w-10 md:h-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-xs md:text-lg">{getTaskCountByStatus('inProgress')}</div>
                                  <div><p className="text-[9px] md:text-[10px] uppercase font-bold text-blue-500 tracking-wider">Đang làm</p></div>
                              </div>
                              <div className="bg-white/60 px-3 py-1.5 md:px-4 md:py-2 rounded-lg md:rounded-xl border border-white/50 shadow-sm flex items-center gap-2 md:gap-3 flex-grow justify-center">
                                  <div className="w-6 h-6 md:w-10 md:h-10 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center font-bold text-xs md:text-lg">{getTaskCountByStatus('done')}</div>
                                  <div><p className="text-[9px] md:text-[10px] uppercase font-bold text-emerald-500 tracking-wider">Xong</p></div>
                              </div>
                          </div>
                      </div>
                  </div>
                )}
            </div>

            <div className={`grid transition-[grid-template-rows] duration-500 ease-in-out ${showKanban ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
              <div className="overflow-hidden">
                <div className={`flex gap-4 md:gap-6 p-4 md:p-6 overflow-x-auto bg-gray-50/30 custom-scrollbar transition-opacity duration-500 snap-x snap-mandatory ${showKanban ? 'opacity-100' : 'opacity-0'}`}>
                  {[
                    { id: 'todo', title: 'Cần thực hiện', color: 'bg-white/40', badge: 'bg-gray-200 text-gray-600' },
                    { id: 'inProgress', title: 'Đang triển khai', color: 'bg-blue-50/40', badge: 'bg-blue-200 text-blue-700' },
                    { id: 'done', title: 'Hoàn thành', color: 'bg-emerald-50/40', badge: 'bg-emerald-200 text-emerald-700' }
                  ].map(column => (
                    <div key={column.id} className={`flex flex-col w-[85vw] md:w-1/3 md:min-w-[320px] shrink-0 snap-center rounded-[20px] md:rounded-3xl border border-white/80 shadow-sm ${column.color} backdrop-blur-md h-max`} onDragOver={handleDragOver} onDrop={(e) => handleDrop(e, column.id)}>
                      <div className="px-4 py-3 md:px-5 md:py-4 flex items-center justify-between border-b border-white/50 bg-white/40 rounded-t-[20px] md:rounded-t-3xl">
                        <h3 className="font-bold text-gray-800 text-sm md:text-base">{column.title}</h3>
                        <span className={`px-2 py-0.5 md:px-2.5 md:py-1 rounded-md md:rounded-lg text-[10px] md:text-xs font-bold ${column.badge}`}>{filteredKanbanTasks.filter(t => t.status === column.id).length}</span>
                      </div>
                      <div className="p-3 md:p-4 space-y-3 md:space-y-4">
                        {filteredKanbanTasks.filter(t => t.status === column.id).map(task => (
                          <div key={task.id} draggable onDragStart={(e) => handleDragStart(e, task)} onDragEnd={handleDragEnd} onClick={() => setSelectedDoc(task)} className={`bg-white/95 p-4 md:p-5 rounded-xl md:rounded-2xl border cursor-grab active:cursor-grabbing transition-all hover:-translate-y-1 ${selectedDoc?.id === task.id ? 'border-blue-500 shadow-md ring-2 md:ring-4 ring-blue-50' : 'border-white shadow-sm hover:shadow-md'}`}>
                            <div className="flex justify-between items-center mb-2 md:mb-3">
                              <div className="flex gap-1 md:gap-1.5 opacity-100 md:opacity-60 md:hover:opacity-100 transition-opacity">
                                <button onClick={(e) => { e.stopPropagation(); openEditTaskModal(task); }} className="p-1 md:p-1.5 text-gray-500 hover:text-blue-600 bg-gray-100 hover:bg-blue-100 rounded-md transition-colors" title="Sửa">{Icons.edit}</button>
                                <button onClick={(e) => { e.stopPropagation(); handleDeleteTaskInline(e, task.id); }} className="p-1 md:p-1.5 text-gray-500 hover:text-red-600 bg-gray-100 hover:bg-red-100 rounded-md transition-colors" title="Xóa">{Icons.delete}</button>
                              </div>
                              {task.fileUrl && <svg className="w-4 h-4 md:w-5 md:h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.182 15.182a4.5 4.5 0 01-6.364 0M21 12a9 9 0 11-18 0 9 9 0 0118 0zM9.75 9.75c0 .414-.168.75-.375.75S9 10.164 9 9.75 9.168 9 9.375 9s.375.336.375.75zm3.636 0c0 .414-.168.75-.375.75s-.375-.336-.375-.75.168-.75.375-.75.375.336.375.75z"></path></svg>}
                            </div>
                            <p className="font-bold text-gray-900 mb-3 md:mb-4 text-sm md:text-base leading-snug">{task.title}</p>
                            <div className="flex items-center justify-between border-t border-gray-100 pt-2 md:pt-3 mt-1">
                              <div className="flex items-center gap-1.5 md:gap-2.5">
                                <div className="w-6 h-6 md:w-7 md:h-7 rounded-full bg-gradient-to-tr from-gray-200 to-gray-300 border-2 border-white shadow-sm flex items-center justify-center text-[10px] md:text-xs text-gray-700 font-bold">{task.assignee ? task.assignee.charAt(0).toUpperCase() : '?'}</div>
                                <span className="text-[10px] md:text-xs font-semibold text-gray-500">{task.assignee}</span>
                              </div>
                              <span className={`text-[9px] md:text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 md:px-2 rounded border ${task.tagColor || 'bg-gray-100 text-gray-600 border-gray-200'}`}>{task.tag || 'Khác'}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* THIẾT KẾ MASTER-DETAIL CHO MOBILE */}
        <div className={`flex flex-col md:flex-row gap-3 md:gap-5 w-full transition-all duration-500 ${isFullscreen ? 'fixed inset-0 z-[200] bg-white/90 p-2 md:p-4 backdrop-blur-md' : 'flex-grow min-h-[400px] md:min-h-[500px]'}`}>
          
          {/* SIDEBAR */}
          <div ref={sidebarRef} className={`flex-shrink-0 bg-white/50 backdrop-blur-3xl border border-white/60 shadow-xl rounded-[20px] md:rounded-[28px] flex flex-col overflow-hidden relative ${isFullscreen ? 'hidden' : 'flex'} max-md:!w-full max-md:${selectedDoc ? 'hidden' : 'flex'} max-md:h-auto md:w-auto`} style={typeof window !== 'undefined' && window.innerWidth >= 768 ? { width: sidebarWidth } : {}}>
            <div className="p-4 md:p-6 border-b border-white/40 bg-gradient-to-br from-white/60 to-transparent relative z-10 flex flex-col gap-3 md:gap-4">
              <div className="flex justify-between items-start">
                <div className="pr-2">
                  <h2 className="text-lg md:text-xl font-bold text-gray-900 tracking-tight mb-1 truncate max-md:whitespace-normal" title={currentData.title}>{currentData.title}</h2>
                  <p className="text-xs md:text-sm text-gray-600 font-medium truncate max-md:whitespace-normal" title={currentData.subtitle}>{currentData.subtitle}</p>
                </div>
                <button onClick={() => setIsStageModalOpen(true)} className="p-1.5 md:p-2 bg-white/80 hover:bg-blue-50 text-blue-600 rounded-lg md:rounded-xl shadow-sm border border-white transition-colors shrink-0" title="Thêm Nhóm tài liệu mới">
                  {Icons.add}
                </button>
              </div>
            </div>
            
            <div className="flex-grow overflow-y-auto p-3 md:p-4 space-y-2 md:space-y-3 custom-scrollbar bg-gray-50/30">
              {filteredStages.map((stage) => (
                <div key={stage.id} className="bg-white/80 backdrop-blur-md rounded-xl md:rounded-2xl shadow-sm border border-white overflow-hidden group/stage relative">
                  <div className="flex justify-between items-center px-3 py-2 md:px-4 md:py-3 hover:bg-white transition-colors cursor-pointer" onClick={() => setOpenStage(openStage === stage.id ? null : stage.id)}>
                    <h3 className="text-xs md:text-sm font-bold text-gray-900 text-left pr-2 flex-grow leading-snug">{stage.name}</h3>
                    
                    <div className="flex items-center opacity-100 md:opacity-0 md:group-hover/stage:opacity-100 transition-opacity">
                        <button onClick={(e) => { e.stopPropagation(); openAddDocModal(stage.id); }} className="p-1 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-md transition-colors">{Icons.add}</button>
                        <button onClick={(e) => { e.stopPropagation(); handleDeleteStage(e, stage.id); }} className="p-1 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-md transition-colors">{Icons.delete}</button>
                    </div>

                    <div className={`ml-1 md:ml-2 p-0.5 md:p-1 rounded-full transition-colors ${openStage === stage.id ? 'bg-gray-100' : ''}`}>
                       <svg className={`w-3 h-3 md:w-4 md:h-4 text-gray-500 transition-transform ${openStage === stage.id ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7"></path></svg>
                    </div>
                  </div>
                  
                  <div className={`px-2 pb-2 md:px-3 md:pb-3 pt-0 grid gap-1.5 md:gap-2 transition-all ${openStage === stage.id || searchQuery ? 'block' : 'hidden'}`}>
                    {stage.docs.map((doc) => (
                      <div key={doc.id} onClick={() => setSelectedDoc(doc)} className={`w-full text-left p-2.5 md:p-3 rounded-lg md:rounded-xl border transition-all flex items-start gap-2.5 md:gap-3 relative group/doc cursor-pointer ${selectedDoc?.id === doc.id ? 'bg-blue-50 border-blue-200 shadow-sm' : 'bg-white border-transparent hover:border-gray-200 shadow-sm'}`}>
                        {Icons[doc.iconType] || Icons.pdf}
                        <div className="flex-grow pt-0.5 pr-12 md:pr-14">
                          <p className={`text-xs md:text-sm font-semibold leading-tight mb-0.5 md:mb-1 ${selectedDoc?.id === doc.id ? 'text-blue-800' : 'text-gray-800'}`}>{doc.title}</p>
                          <p className="text-[9px] md:text-[10px] text-gray-400 font-bold uppercase tracking-widest">{doc.source}</p>
                        </div>
                        <div className="absolute right-1.5 md:right-2 top-2 md:top-3 flex gap-0.5 md:gap-1 opacity-100 md:opacity-0 md:group-hover/doc:opacity-100 transition-opacity">
                            <button onClick={(e) => { e.stopPropagation(); openEditDocModal(doc, stage.id); }} className="p-1 text-gray-400 hover:text-blue-600 bg-gray-50 hover:bg-blue-100 rounded-md">{Icons.edit}</button>
                            <button onClick={(e) => { e.stopPropagation(); handleDeleteDocInline(e, stage.id, doc.id); }} className="p-1 text-gray-400 hover:text-red-600 bg-gray-50 hover:bg-red-100 rounded-md">{Icons.delete}</button>
                        </div>
                      </div>
                    ))}
                    {stage.docs.length === 0 && <p className="text-[10px] md:text-xs text-gray-400 italic px-2 py-1">Chưa có tài liệu nào.</p>}
                  </div>
                </div>
              ))}
              {filteredStages.length === 0 && <div className="text-center p-4 text-gray-500 font-medium text-xs md:text-sm">Chưa có nhóm tài liệu nào.</div>}
            </div>
          </div>

          {/* CỘT KÉO THẢ */}
          <div onMouseDown={() => setIsResizing(true)} className={`w-4 flex-shrink-0 cursor-col-resize items-center justify-center group ${isFullscreen ? 'hidden' : 'hidden md:flex'}`}>
            <div className={`h-16 w-1.5 rounded-full transition-colors ${isResizing ? 'bg-blue-500' : 'bg-white/60 group-hover:bg-blue-400'}`}></div>
          </div>

          {/* VÙNG ĐỌC TÀI LIỆU */}
          <div className={`bg-white/60 backdrop-blur-3xl border border-white/80 shadow-2xl rounded-[20px] md:rounded-[28px] flex-col overflow-hidden max-md:!w-full max-md:${selectedDoc ? 'flex min-h-[60vh]' : 'hidden'} md:flex flex-grow`}>
            <div className="bg-white/80 px-4 md:px-8 py-3 md:py-5 border-b border-white/50 flex justify-between items-center z-10 shadow-sm flex-wrap gap-2">
              <div className="flex items-center gap-2 md:gap-3 flex-grow overflow-hidden">
                <button onClick={() => { setSelectedDoc(null); setIsFullscreen(false); }} className="md:hidden p-1.5 bg-blue-50 text-blue-600 rounded-lg shrink-0">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path></svg>
                </button>
                <div className="w-1.5 h-4 md:w-2 md:h-6 bg-blue-500 rounded-full shrink-0"></div>
                <h2 className="text-sm md:text-lg font-bold text-gray-900 truncate">{selectedDoc ? selectedDoc.title : "Chưa chọn tài liệu"}</h2>
              </div>
              
              {selectedDoc && (
                <div className="flex gap-1 md:gap-2 items-center flex-shrink-0">
                  <span className="hidden md:inline-block px-3 py-1.5 bg-gray-100 text-gray-600 text-xs font-bold rounded-lg uppercase tracking-wider">{selectedDoc.type || "Tài liệu"}</span>
                  
                  <button onClick={() => setIsFullscreen(!isFullscreen)} className={`hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-colors shadow-sm ${isFullscreen ? 'bg-blue-50 hover:bg-blue-100 text-blue-600' : 'bg-gray-50 hover:bg-gray-200 text-gray-600'}`} title={isFullscreen ? "Thu nhỏ" : "Toàn màn hình"}>
                    {isFullscreen ? Icons.minimize : Icons.maximize}
                    <span className="text-xs font-bold">{isFullscreen ? 'Thu nhỏ' : 'Phóng to'}</span>
                  </button>
                  
                  {selectedDoc.fileUrl && (
                    <button onClick={handleDeleteFile} className="flex items-center gap-1 md:gap-1.5 px-2 md:px-3 py-1.5 rounded-lg bg-red-50 hover:bg-red-100 text-red-600 transition-colors shadow-sm" title="Xóa tài liệu này">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                      <span className="text-[10px] md:text-xs font-bold hidden sm:inline">Xóa file</span>
                    </button>
                  )}

                  <button onClick={() => { setSelectedDoc(null); setIsFullscreen(false); }} className="hidden md:block p-1.5 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-500 transition-colors ml-1">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12"></path></svg>
                  </button>
                </div>
              )}
            </div>
            
            <div className="flex-grow bg-gray-100/50 relative min-h-[300px] md:min-h-0">
              {!selectedDoc ? (
                <div className="absolute inset-0 flex items-center justify-center flex-col text-gray-400 p-4 text-center">
                  <svg className="w-16 h-16 md:w-20 md:h-20 mb-4 md:mb-6 opacity-20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z"></path></svg>
                  <p className="font-semibold text-base md:text-lg text-gray-500">Môi trường làm việc trống</p>
                  <p className="text-xs md:text-sm text-gray-400 mt-2 max-w-sm">Vui lòng chọn tài liệu từ danh sách bên trái hoặc thẻ công việc ở bảng phía trên</p>
                </div>
              ) : selectedDoc.fileUrl ? (
                (selectedDoc.fileUrl.startsWith('blob:') || selectedDoc.fileUrl.startsWith('data:')) ? (
                   <iframe src={selectedDoc.fileUrl} className="w-full h-full border-none bg-white" title="Local PDF Viewer"></iframe>
                ) : (
                  <iframe src={`https://docs.google.com/gview?url=${selectedDoc.fileUrl}&embedded=true`} className="w-full h-full border-none bg-white" title="Document Viewer"></iframe>
                )
              ) : (
                <div className="absolute inset-0 flex items-center justify-center p-4 md:p-8 bg-white/50">
                  <div className="w-full max-w-md bg-white rounded-2xl md:rounded-3xl border-2 border-dashed border-red-300 p-6 md:p-10 flex flex-col items-center justify-center text-center shadow-sm hover:bg-red-50/50 transition-colors">
                    {isUploading ? (
                      <div className="w-full flex flex-col items-center">
                        <div className="w-10 h-10 md:w-12 h-12 border-4 border-red-200 border-t-red-600 rounded-full animate-spin mb-3 md:mb-4"></div>
                        <p className="font-bold text-red-800 text-sm md:text-base">Đang tải hệ thống...</p>
                        <div className="w-full bg-gray-200 rounded-full h-1.5 md:h-2 mt-3 md:mt-4">
                          <div className="bg-red-600 h-1.5 md:h-2 rounded-full transition-all duration-200" style={{ width: `${uploadProgress}%` }}></div>
                        </div>
                      </div>
                    ) : (
                      <>
                        <div className="w-16 h-16 md:w-20 md:h-20 bg-red-100 text-red-500 rounded-full flex items-center justify-center mb-4 md:mb-6">
                          <svg className="w-8 h-8 md:w-10 md:h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"></path></svg>
                        </div>
                        <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-1 md:mb-2">Tải tài liệu PDF lên</h3>
                        <p className="text-gray-500 text-xs md:text-sm mb-6 md:mb-8">Hệ thống đã được thiết lập để bảo toàn file khi chuyển trang. Hãy chọn file PDF (Dưới 3MB).</p>
                        
                        <input type="file" className="hidden" id="file-upload" accept=".pdf" onChange={handleFileUpload} />
                        <label htmlFor="file-upload" className="cursor-pointer bg-red-600 hover:bg-red-700 text-white font-bold py-2.5 md:py-3 px-6 md:px-8 rounded-xl shadow-md transition-all text-sm md:text-base">
                          Chọn File PDF
                        </label>
                      </>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

      </div>

      {/* CÁC MODAL */}
      {isMenuModalOpen && (
        <div className="fixed inset-0 z-[300] flex items-center justify-center bg-gray-900/40 backdrop-blur-sm p-4">
          <div className="bg-white rounded-[20px] md:rounded-[24px] shadow-2xl w-full max-w-[90%] md:max-w-sm overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="px-4 md:px-6 py-3 md:py-4 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
              <h3 className="text-base md:text-lg font-bold text-gray-900">{menuModalMode === 'add' ? 'Thêm danh mục mới' : 'Đổi tên danh mục'}</h3>
              <button onClick={() => setIsMenuModalOpen(false)} className="text-gray-400 hover:text-gray-700"><svg className="w-5 h-5 md:w-6 md:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg></button>
            </div>
            <div className="p-4 md:p-6">
              <div>
                <label className="block text-xs md:text-sm font-bold text-gray-700 mb-1">Tên danh mục</label>
                <input type="text" value={menuForm.title} onChange={(e) => setMenuForm({...menuForm, title: e.target.value})} className="w-full px-3 py-2 md:px-4 md:py-2 border border-gray-200 rounded-lg md:rounded-xl text-gray-900 text-sm focus:ring-2 focus:ring-blue-500 outline-none" placeholder="VD: Văn bản Sở Giáo dục..." autoFocus />
              </div>
            </div>
            <div className="px-4 md:px-6 py-3 md:py-4 bg-gray-50 flex justify-end gap-2 md:gap-3 border-t border-gray-100">
              <button onClick={() => setIsMenuModalOpen(false)} className="px-3 py-1.5 md:px-4 md:py-2 rounded-lg md:rounded-xl font-bold text-gray-600 text-sm hover:bg-gray-200">Hủy</button>
              <button onClick={handleSaveMenu} className="px-3 py-1.5 md:px-4 md:py-2 rounded-lg md:rounded-xl font-bold bg-blue-600 text-white text-sm shadow-md hover:bg-blue-700">Lưu lại</button>
            </div>
          </div>
        </div>
      )}

      {isStageModalOpen && (
        <div className="fixed inset-0 z-[300] flex items-center justify-center bg-gray-900/40 backdrop-blur-sm p-4">
          <div className="bg-white rounded-[20px] md:rounded-[24px] shadow-2xl w-full max-w-[90%] md:max-w-sm overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="px-4 md:px-6 py-3 md:py-4 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
              <h3 className="text-base md:text-lg font-bold text-gray-900">Thêm nhóm tài liệu mới</h3>
              <button onClick={() => setIsStageModalOpen(false)} className="text-gray-400 hover:text-gray-700"><svg className="w-5 h-5 md:w-6 md:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg></button>
            </div>
            <div className="p-4 md:p-6">
              <div>
                <label className="block text-xs md:text-sm font-bold text-gray-700 mb-1">Tên nhóm</label>
                <input type="text" value={stageForm.name} onChange={(e) => setStageForm({ name: e.target.value })} className="w-full px-3 py-2 md:px-4 md:py-2 border border-gray-200 rounded-lg md:rounded-xl text-gray-900 text-sm focus:ring-2 focus:ring-blue-500 outline-none" placeholder="VD: Giai đoạn 1..." autoFocus />
              </div>
            </div>
            <div className="px-4 md:px-6 py-3 md:py-4 bg-gray-50 flex justify-end gap-2 md:gap-3 border-t border-gray-100">
              <button onClick={() => setIsStageModalOpen(false)} className="px-3 py-1.5 md:px-4 md:py-2 rounded-lg md:rounded-xl font-bold text-gray-600 text-sm hover:bg-gray-200">Hủy</button>
              <button onClick={handleAddStage} className="px-3 py-1.5 md:px-4 md:py-2 rounded-lg md:rounded-xl font-bold bg-blue-600 text-white text-sm shadow-md hover:bg-blue-700">Thêm</button>
            </div>
          </div>
        </div>
      )}

      {isTaskModalOpen && (
        <div className="fixed inset-0 z-[300] flex items-center justify-center bg-gray-900/40 backdrop-blur-sm p-4">
          <div className="bg-white rounded-[20px] md:rounded-[24px] shadow-2xl w-full max-w-[90%] md:max-w-md overflow-hidden animate-in zoom-in-95 duration-200 max-h-[90vh] flex flex-col">
            <div className="px-4 md:px-6 py-3 md:py-4 border-b border-gray-100 flex justify-between items-center bg-gray-50/50 shrink-0">
              <h3 className="text-base md:text-lg font-bold text-gray-900">{taskModalMode === 'add' ? 'Tạo thẻ công việc mới' : 'Chỉnh sửa thẻ'}</h3>
              <button onClick={() => setIsTaskModalOpen(false)} className="text-gray-400 hover:text-gray-700"><svg className="w-5 h-5 md:w-6 md:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg></button>
            </div>
            <div className="p-4 md:p-6 space-y-3 md:space-y-4 overflow-y-auto">
              <div>
                <label className="block text-xs md:text-sm font-bold text-gray-700 mb-1">Tên công việc</label>
                <input type="text" value={taskForm.title} onChange={(e) => setTaskForm({...taskForm, title: e.target.value})} className="w-full px-3 py-2 md:px-4 md:py-2 border border-gray-200 rounded-lg md:rounded-xl text-gray-900 text-sm focus:ring-2 focus:ring-blue-500 outline-none" placeholder="Nhập tên..." autoFocus />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
                <div>
                  <label className="block text-xs md:text-sm font-bold text-gray-700 mb-1">Người phụ trách</label>
                  <input type="text" value={taskForm.assignee} onChange={(e) => setTaskForm({...taskForm, assignee: e.target.value})} className="w-full px-3 py-2 md:px-4 md:py-2 border border-gray-200 rounded-lg md:rounded-xl text-gray-900 text-sm focus:ring-2 focus:ring-blue-500 outline-none" placeholder="VD: Đ/c Nam" />
                </div>
                <div>
                  <label className="block text-xs md:text-sm font-bold text-gray-700 mb-1">Phân loại</label>
                  <select value={taskForm.tag} onChange={(e) => setTaskForm({...taskForm, tag: e.target.value})} className="w-full px-3 py-2 md:px-4 md:py-2 border border-gray-200 rounded-lg md:rounded-xl text-gray-900 text-sm focus:ring-2 focus:ring-blue-500 outline-none bg-white">
                    <option value="Hành chính">Hành chính</option>
                    <option value="Nhân sự">Nhân sự</option>
                    <option value="Hậu cần">Hậu cần</option>
                    <option value="Hiện trường">Hiện trường</option>
                    <option value="Văn bản">Văn bản</option>
                  </select>
                </div>
              </div>
            </div>
            <div className="px-4 md:px-6 py-3 md:py-4 bg-gray-50 flex justify-end gap-2 md:gap-3 border-t border-gray-100 shrink-0">
              <button onClick={() => setIsTaskModalOpen(false)} className="px-3 py-1.5 md:px-5 md:py-2 rounded-lg md:rounded-xl font-bold text-gray-600 text-sm hover:bg-gray-200">Hủy</button>
              <button onClick={handleSaveTask} className="px-3 py-1.5 md:px-5 md:py-2 rounded-lg md:rounded-xl font-bold bg-blue-600 text-white text-sm shadow-md hover:bg-blue-700">Lưu lại</button>
            </div>
          </div>
        </div>
      )}

      {isDocModalOpen && (
        <div className="fixed inset-0 z-[300] flex items-center justify-center bg-gray-900/40 backdrop-blur-sm p-4">
          <div className="bg-white rounded-[20px] md:rounded-[24px] shadow-2xl w-full max-w-[90%] md:max-w-sm overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="px-4 md:px-6 py-3 md:py-4 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
              <h3 className="text-base md:text-lg font-bold text-gray-900">{docModalMode === 'add' ? 'Thêm tên tài liệu' : 'Chỉnh sửa tên'}</h3>
              <button onClick={() => setIsDocModalOpen(false)} className="text-gray-400 hover:text-gray-700"><svg className="w-5 h-5 md:w-6 md:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg></button>
            </div>
            <div className="p-4 md:p-6">
              <div>
                <label className="block text-xs md:text-sm font-bold text-gray-700 mb-1">Tên tài liệu</label>
                <input type="text" value={docForm.title} onChange={(e) => setDocForm({...docForm, title: e.target.value})} className="w-full px-3 py-2 md:px-4 md:py-2 border border-gray-200 rounded-lg md:rounded-xl text-gray-900 text-sm focus:ring-2 focus:ring-blue-500 outline-none" placeholder="VD: Kế hoạch chi tiết..." autoFocus />
              </div>
            </div>
            <div className="px-4 md:px-6 py-3 md:py-4 bg-gray-50 flex justify-end gap-2 md:gap-3 border-t border-gray-100">
              <button onClick={() => setIsDocModalOpen(false)} className="px-3 py-1.5 md:px-4 md:py-2 rounded-lg md:rounded-xl font-bold text-gray-600 text-sm hover:bg-gray-200">Hủy</button>
              <button onClick={handleSaveDoc} className="px-3 py-1.5 md:px-4 md:py-2 rounded-lg md:rounded-xl font-bold bg-blue-600 text-white text-sm shadow-md hover:bg-blue-700">Lưu lại</button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}