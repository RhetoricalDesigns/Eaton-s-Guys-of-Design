import React, { useEffect, useMemo, useState } from 'react';
import { User } from 'firebase/auth';
import {
  Check,
  ExternalLink,
  FileText,
  Folder,
  Image as ImageIcon,
  LogOut,
  RefreshCw,
  Sparkles,
  X,
} from 'lucide-react';
import {
  DriveFileItem,
  fetchDriveImageObjectUrl,
  fetchDriveImagePersistentDataUrl,
  fetchDriveTextExcerpt,
  findEatonsFolders,
  googleSignIn,
  initAuth,
  listDriveFolderContents,
  logout,
} from '../lib/googleDriveAuth';
import { EditorialImageKey, Product } from '../types';

export const EDITORIAL_SLOTS: {
  key: EditorialImageKey;
  label: string;
  aspectHint: string;
}[] = [
  {
    key: 'heroAtelier',
    label: 'Home Hero Banner (Full-Width Lifestyle)',
    aspectHint: 'Best with wide Landscape photo (16:9 / 3:2)',
  },
  {
    key: 'craftsmanWorkshop',
    label: 'Workshop & Heritage Editorial (Home + Studio & BBG)',
    aspectHint: 'Best with Landscape workshop / bench / showroom photo',
  },
  {
    key: 'tileDining',
    label: 'Home Space Tile: Dining & Banquet + Timber Library',
    aspectHint: 'Best with warm editorial dining / wood slab scene',
  },
  {
    key: 'tileIslands',
    label: 'Home Space Tile: Kitchen Islands + Ash Timber Card',
    aspectHint: 'Best with interior kitchen island / carpentry photo',
  },
  {
    key: 'tileDriftwood',
    label: 'Home Space Tile: Driftwood & Sculpture',
    aspectHint: 'Best with coastal driftwood / sculptural installation',
  },
  {
    key: 'tileLighting',
    label: 'Home Space Tile: Lighting & Forged Metal',
    aspectHint: 'Best with wrought iron / chandelier / metalwork',
  },
];

interface DriveArchiveModalProps {
  isOpen: boolean;
  onClose: () => void;
  catalogue: Product[];
  onAssignDriveImage: (productId: string, persistentDataUrl: string) => void;
  onAssignEditorialImage: (
    slotKey: EditorialImageKey,
    persistentDataUrl: string
  ) => void;
}

export const DriveArchiveModal: React.FC<DriveArchiveModalProps> = ({
  isOpen,
  onClose,
  catalogue,
  onAssignDriveImage,
  onAssignEditorialImage,
}) => {
  const [needsAuth, setNeedsAuth] = useState(true);
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [loading, setLoading] = useState(false);
  const [savingFileId, setSavingFileId] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const [folders, setFolders] = useState<DriveFileItem[]>([]);
  const [activeFolder, setActiveFolder] = useState<DriveFileItem | null>(null);
  const [folderHistory, setFolderHistory] = useState<DriveFileItem[]>([]);
  const [files, setFiles] = useState<DriveFileItem[]>([]);
  const [imageUrls, setImageUrls] = useState<Record<string, string>>({});
  const [orientationFilter, setOrientationFilter] = useState<
    'all' | 'landscape' | 'portrait'
  >('all');
  const [selectedDocText, setSelectedDocText] = useState<{
    name: string;
    content: string;
  } | null>(null);

  const [targetMode, setTargetMode] = useState<'editorial' | 'product'>(
    'editorial'
  );
  const [targetEditorialSlot, setTargetEditorialSlot] =
    useState<EditorialImageKey>('heroAtelier');
  const [targetProductId, setTargetProductId] = useState<string>(
    catalogue[0]?.id ?? ''
  );
  const [appliedFileId, setAppliedFileId] = useState<string | null>(null);

  useEffect(() => {
    const unsubscribe = initAuth(
      (authedUser, accessToken) => {
        setUser(authedUser);
        setToken(accessToken);
        setNeedsAuth(false);
      },
      () => {
        setUser(null);
        setToken(null);
        setNeedsAuth(true);
      }
    );
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const loadEatonsFolder = async (accessToken: string) => {
    setLoading(true);
    setErrorMsg(null);
    setSelectedDocText(null);
    try {
      const matchedFolders = await findEatonsFolders(accessToken);
      setFolders(matchedFolders);

      if (matchedFolders.length === 0) {
        const rootFolder: DriveFileItem = {
          id: 'root',
          name: 'My Drive',
          mimeType: 'application/vnd.google-apps.folder',
        };
        setActiveFolder(rootFolder);
        setFolderHistory([rootFolder]);
        await loadFolderItems(accessToken, 'root');
        return;
      }

      const preferred =
        matchedFolders.find((f) =>
          f.name.toLowerCase().includes('eaton')
        ) ??
        matchedFolders.find((f) =>
          f.name.toLowerCase().includes('client')
        ) ??
        matchedFolders[0];

      setActiveFolder(preferred);
      setFolderHistory([preferred]);
      await loadFolderItems(accessToken, preferred.id);
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : 'Unable to access Google Drive.';
      setErrorMsg(message);
    } finally {
      setLoading(false);
    }
  };

  const loadFolderItems = async (accessToken: string, folderId: string) => {
    setLoading(true);
    setErrorMsg(null);
    try {
      const items = await listDriveFolderContents(accessToken, folderId);
      setFiles(items);

      // Hydrate previews for image files
      const imageFiles = items.filter((item) =>
        item.mimeType.startsWith('image/')
      );
      const nextMap: Record<string, string> = {};
      await Promise.all(
        imageFiles.slice(0, 24).map(async (imgFile) => {
          try {
            const objUrl = await fetchDriveImageObjectUrl(
              accessToken,
              imgFile.id
            );
            nextMap[imgFile.id] = objUrl;
          } catch {
            // Skip unreadable media item cleanly
          }
        })
      );
      setImageUrls((prev) => ({ ...prev, ...nextMap }));
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : 'Failed to list folder contents.';
      setErrorMsg(message);
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = async () => {
    setIsLoggingIn(true);
    setErrorMsg(null);
    try {
      const result = await googleSignIn();
      if (result) {
        setUser(result.user);
        setToken(result.accessToken);
        setNeedsAuth(false);
        await loadEatonsFolder(result.accessToken);
      }
    } catch (err: unknown) {
      const message =
        err instanceof Error
          ? err.message
          : 'Google Sign-In was cancelled or failed.';
      setErrorMsg(message);
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleSignOut = async () => {
    await logout();
    setUser(null);
    setToken(null);
    setNeedsAuth(true);
    setFolders([]);
    setFiles([]);
    setActiveFolder(null);
    setFolderHistory([]);
    setSelectedDocText(null);
  };

  const handleOpenSubfolder = async (folder: DriveFileItem) => {
    if (!token) return;
    setActiveFolder(folder);
    setFolderHistory((prev) => [...prev, folder]);
    setSelectedDocText(null);
    await loadFolderItems(token, folder.id);
  };

  const handleBrowseMyDriveRoot = async () => {
    if (!token) return;
    const rootFolder: DriveFileItem = {
      id: 'root',
      name: 'My Drive',
      mimeType: 'application/vnd.google-apps.folder',
    };
    setActiveFolder(rootFolder);
    setFolderHistory([rootFolder]);
    setSelectedDocText(null);
    await loadFolderItems(token, 'root');
  };

  const handleBreadcrumbClick = async (index: number) => {
    if (!token) return;
    const target = folderHistory[index];
    setActiveFolder(target);
    setFolderHistory((prev) => prev.slice(0, index + 1));
    setSelectedDocText(null);
    await loadFolderItems(token, target.id);
  };

  const handleReadDocument = async (file: DriveFileItem) => {
    if (!token) return;
    setLoading(true);
    try {
      const text = await fetchDriveTextExcerpt(token, file);
      setSelectedDocText({ name: file.name, content: text });
    } catch (err: unknown) {
      setErrorMsg(
        err instanceof Error ? err.message : 'Unable to read this file.'
      );
    } finally {
      setLoading(false);
    }
  };

  const handleApplyImage = async (fileId: string) => {
    if (!token) return;
    setSavingFileId(fileId);
    setErrorMsg(null);
    try {
      const persistentUrl = await fetchDriveImagePersistentDataUrl(
        token,
        fileId,
        targetMode === 'editorial' ? 1800 : 1200
      );
      if (targetMode === 'editorial') {
        onAssignEditorialImage(targetEditorialSlot, persistentUrl);
      } else if (targetProductId) {
        onAssignDriveImage(targetProductId, persistentUrl);
      }
      setAppliedFileId(fileId);
      setTimeout(() => setAppliedFileId(null), 2200);
    } catch (err: unknown) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : 'Could not save selected Drive image.'
      );
    } finally {
      setSavingFileId(null);
    }
  };

  useEffect(() => {
    if (isOpen && token && folders.length === 0 && !loading) {
      void loadEatonsFolder(token);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, token]);

  const visibleFiles = useMemo(() => {
    if (orientationFilter === 'all') return files;
    return files.filter((f) => {
      if (f.mimeType === 'application/vnd.google-apps.folder') return true;
      if (!f.mimeType.startsWith('image/')) return false;
      const w = f.imageMediaMetadata?.width ?? 0;
      const h = f.imageMediaMetadata?.height ?? 0;
      if (!w || !h) return true;
      if (orientationFilter === 'landscape') return w >= h;
      return h > w;
    });
  }, [files, orientationFilter]);

  const activeSlotMeta = EDITORIAL_SLOTS.find(
    (s) => s.key === targetEditorialSlot
  );

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="drive-archive-title"
    >
      <div
        className="fixed inset-0 bg-[#1c1b19]/55 backdrop-blur-xs"
        onClick={onClose}
      />

      <div className="relative z-10 w-full max-w-5xl max-h-[90vh] overflow-y-auto bg-white border border-[#e6e2da] shadow-2xl flex flex-col">
        {/* Header */}
        <div className="px-6 py-5 border-b border-[#e6e2da] flex items-center justify-between gap-4 bg-[#f6f4f0]">
          <div>
            <p className="text-[11px] uppercase tracking-[0.16em] text-[#9c6b43] font-medium">
              Google Drive Studio Archive · /Client Folders/Eaton’s
            </p>
            <h2
              id="drive-archive-title"
              className="font-serif text-2xl sm:text-3xl text-[#1c1b19] mt-0.5"
            >
              Replace Stock Photos From Google Drive
            </h2>
          </div>

          <div className="flex items-center gap-2">
            {!needsAuth && user && (
              <button
                type="button"
                onClick={handleSignOut}
                className="inline-flex items-center gap-1.5 px-3 py-2 border border-[#e6e2da] bg-white text-xs text-[#6e6a63] hover:text-[#1c1b19] cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Sign out</span>
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close Google Drive Archive"
              className="w-10 h-10 flex items-center justify-center border border-[#e6e2da] bg-white text-[#6e6a63] hover:text-[#1c1b19] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="p-6 sm:p-8 space-y-6">
          {errorMsg && (
            <div className="p-4 bg-[#f4efe5] border border-[#b47b32] text-xs text-[#1d211e]">
              {errorMsg}
            </div>
          )}

          {needsAuth ? (
            <div className="py-10 text-center max-w-lg mx-auto space-y-5">
              <p className="font-serif text-3xl text-[#1d211e]">
                Connect Your Google Drive Folder
              </p>
              <p className="text-sm leading-relaxed text-[#656a63]">
                Sign in with Google to browse{' '}
                <span className="font-medium text-[#1d211e]">
                  /Client Folders/Eaton’s
                </span>{' '}
                directly in the browser. We’ll detect image orientation and
                resolution so you can drop the best wide showroom &amp; workshop
                photos straight into your Hero Banner, Workshop Story, and
                Collection Tiles.
              </p>

              <div className="pt-2 flex justify-center">
                <button
                  type="button"
                  onClick={handleLogin}
                  disabled={isLoggingIn}
                  className="gsi-material-button"
                >
                  <div className="gsi-material-button-state" />
                  <div className="gsi-material-button-content-wrapper">
                    <div className="gsi-material-button-icon">
                      <svg
                        version="1.1"
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 48 48"
                        style={{ display: 'block' }}
                      >
                        <path
                          fill="#EA4335"
                          d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
                        />
                        <path
                          fill="#4285F4"
                          d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
                        />
                        <path
                          fill="#FBBC05"
                          d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
                        />
                        <path
                          fill="#34A853"
                          d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
                        />
                        <path fill="none" d="M0 0h48v48H0z" />
                      </svg>
                    </div>
                    <span className="gsi-material-button-contents">
                      {isLoggingIn ? 'Connecting...' : 'Sign in with Google'}
                    </span>
                    <span style={{ display: 'none' }}>Sign in with Google</span>
                  </div>
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-5">
              {/* Top Assignment Controls */}
              <div className="p-4 bg-[#f4efe5] border border-[#d8d0c2] space-y-3">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[11px] uppercase tracking-[0.14em] text-[#b47b32] font-medium">
                      Assign Mode:
                    </span>
                    <button
                      type="button"
                      onClick={() => setTargetMode('editorial')}
                      className={`px-3 py-1.5 text-xs font-medium border cursor-pointer ${
                        targetMode === 'editorial'
                          ? 'bg-[#173d31] text-white border-[#173d31]'
                          : 'bg-white text-[#1d211e] border-[#d8d0c2]'
                      }`}
                    >
                      Site &amp; Editorial Stock Slots (Non-Product)
                    </button>
                    <button
                      type="button"
                      onClick={() => setTargetMode('product')}
                      className={`px-3 py-1.5 text-xs font-medium border cursor-pointer ${
                        targetMode === 'product'
                          ? 'bg-[#173d31] text-white border-[#173d31]'
                          : 'bg-white text-[#1d211e] border-[#d8d0c2]'
                      }`}
                    >
                      Showroom Product Pieces
                    </button>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    {targetMode === 'editorial' ? (
                      <select
                        value={targetEditorialSlot}
                        onChange={(e) =>
                          setTargetEditorialSlot(
                            e.target.value as EditorialImageKey
                          )
                        }
                        className="px-3 py-2 bg-white border border-[#d8d0c2] text-xs text-[#1d211e] max-w-sm"
                      >
                        {EDITORIAL_SLOTS.map((slot) => (
                          <option key={slot.key} value={slot.key}>
                            {slot.label}
                          </option>
                        ))}
                      </select>
                    ) : (
                      <select
                        value={targetProductId}
                        onChange={(e) => setTargetProductId(e.target.value)}
                        className="px-3 py-2 bg-white border border-[#d8d0c2] text-xs text-[#1d211e] max-w-sm"
                      >
                        {catalogue.map((p) => (
                          <option key={p.id} value={p.id}>
                            {p.sku} · {p.title}
                          </option>
                        ))}
                      </select>
                    )}
                  </div>
                </div>

                {targetMode === 'editorial' && activeSlotMeta && (
                  <p className="text-[11px] text-[#656a63] flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-[#b47b32]" />
                    <span>{activeSlotMeta.aspectHint}</span>
                  </p>
                )}
              </div>

              {/* Navigation & Orientation Filter Bar */}
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-[#d8d0c2]">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#656a63]">
                    <span>
                      Connected as{' '}
                      <span className="font-medium text-[#1d211e]">
                        {user?.email}
                      </span>
                    </span>
                    <span>·</span>
                    <button
                      type="button"
                      onClick={handleBrowseMyDriveRoot}
                      className="text-[#173d31] hover:underline cursor-pointer"
                    >
                      Browse My Drive Root
                    </button>
                  </div>
                  {folderHistory.length > 0 && (
                    <div className="flex flex-wrap items-center gap-1.5 text-xs">
                      {folderHistory.map((crumb, idx) => (
                        <React.Fragment key={crumb.id}>
                          {idx > 0 && <span className="text-[#656a63]">/</span>}
                          <button
                            type="button"
                            onClick={() => handleBreadcrumbClick(idx)}
                            className="font-medium text-[#173d31] hover:underline cursor-pointer"
                          >
                            {crumb.name}
                          </button>
                        </React.Fragment>
                      ))}
                    </div>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {(
                    [
                      { id: 'all', label: 'All Files' },
                      { id: 'landscape', label: 'Landscape (Hero / Workshop)' },
                      { id: 'portrait', label: 'Portrait (Collection Tiles)' },
                    ] as const
                  ).map((filter) => (
                    <button
                      key={filter.id}
                      type="button"
                      onClick={() => setOrientationFilter(filter.id)}
                      className={`px-2.5 py-1.5 text-[11px] border cursor-pointer ${
                        orientationFilter === filter.id
                          ? 'bg-[#1c1b19] text-white border-[#1c1b19]'
                          : 'bg-white text-[#656a63] border-[#d8d0c2] hover:text-[#1c1b19]'
                      }`}
                    >
                      {filter.label}
                    </button>
                  ))}

                  <button
                    type="button"
                    onClick={() =>
                      token &&
                      activeFolder &&
                      loadFolderItems(token, activeFolder.id)
                    }
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[#d8d0c2] text-xs text-[#1d211e] hover:border-[#173d31] cursor-pointer"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>Refresh</span>
                  </button>
                </div>
              </div>

              {/* Matched Eaton / Client folders switcher */}
              {folders.length > 0 && (
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="text-[#656a63]">Quick folders:</span>
                  {folders.map((folder) => (
                    <button
                      key={folder.id}
                      type="button"
                      onClick={() => {
                        if (!token) return;
                        setActiveFolder(folder);
                        setFolderHistory([folder]);
                        void loadFolderItems(token, folder.id);
                      }}
                      className={`px-3 py-1.5 border cursor-pointer ${
                        activeFolder?.id === folder.id
                          ? 'bg-[#173d31] text-[#fffdf8] border-[#173d31]'
                          : 'bg-[#f4efe5] text-[#1d211e] border-[#d8d0c2]'
                      }`}
                    >
                      {folder.name}
                    </button>
                  ))}
                </div>
              )}

              {loading && (
                <p className="text-xs font-mono text-[#656a63]">
                  Reading files from Google Drive...
                </p>
              )}

              {/* Selected Google Doc / Text Reader */}
              {selectedDocText && (
                <div className="p-5 bg-[#f4efe5] border border-[#d8d0c2] space-y-2">
                  <div className="flex items-center justify-between">
                    <p className="font-serif text-xl text-[#173d31]">
                      {selectedDocText.name}
                    </p>
                    <button
                      type="button"
                      onClick={() => setSelectedDocText(null)}
                      className="text-xs text-[#656a63] hover:text-[#1d211e] underline cursor-pointer"
                    >
                      Close Note
                    </button>
                  </div>
                  <pre className="whitespace-pre-wrap font-sans text-xs leading-relaxed text-[#1d211e] max-h-56 overflow-y-auto pt-2 border-t border-[#d8d0c2]">
                    {selectedDocText.content || '(Empty document)'}
                  </pre>
                </div>
              )}

              {/* Files Grid */}
              {!loading && visibleFiles.length === 0 && !errorMsg && (
                <p className="text-sm text-[#656a63] py-6">
                  No matching files in this view. Try opening a subfolder or
                  switching orientation filter.
                </p>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {visibleFiles.map((file) => {
                  const isFolder =
                    file.mimeType === 'application/vnd.google-apps.folder';
                  const isImage = file.mimeType.startsWith('image/');
                  const isReadableDoc =
                    file.mimeType === 'application/vnd.google-apps.document' ||
                    file.mimeType.startsWith('text/');
                  const previewUrl = imageUrls[file.id];
                  const w = file.imageMediaMetadata?.width;
                  const h = file.imageMediaMetadata?.height;
                  const isLandscape = w && h ? w >= h : false;
                  const isHighResHero = w && h ? w >= 1200 && w > h : false;

                  return (
                    <div
                      key={file.id}
                      className="border border-[#d8d0c2] bg-[#f4efe5]/50 p-4 flex flex-col justify-between gap-3"
                    >
                      <div>
                        {isImage && (
                          <div className="relative aspect-[4/3] bg-[#ebe4d7] border border-[#d8d0c2] overflow-hidden mb-3 flex items-center justify-center">
                            {previewUrl ? (
                              <img
                                src={previewUrl}
                                alt={file.name}
                                referrerPolicy="no-referrer"
                                className="w-full h-full object-cover"
                              />
                            ) : (
                              <ImageIcon className="w-6 h-6 text-[#656a63]" />
                            )}
                            {w && h && (
                              <span className="absolute bottom-2 left-2 px-2 py-0.5 bg-[#1c1b19]/80 text-white font-mono text-[10px]">
                                {w}×{h}{' '}
                                {isHighResHero
                                  ? '· Hero Fit'
                                  : isLandscape
                                    ? '· Landscape'
                                    : '· Portrait'}
                              </span>
                            )}
                          </div>
                        )}

                        <div className="flex items-start gap-2.5">
                          {isFolder ? (
                            <Folder className="w-4 h-4 text-[#b47b32] shrink-0 mt-0.5" />
                          ) : isImage ? (
                            <ImageIcon className="w-4 h-4 text-[#173d31] shrink-0 mt-0.5" />
                          ) : (
                            <FileText className="w-4 h-4 text-[#656a63] shrink-0 mt-0.5" />
                          )}
                          <div className="min-w-0">
                            <p className="text-sm font-medium text-[#1d211e] truncate">
                              {file.name}
                            </p>
                            <p className="text-[11px] font-mono text-[#656a63] truncate">
                              {isFolder
                                ? 'Folder'
                                : file.mimeType.split('/').pop()}
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="pt-2 border-t border-[#d8d0c2] flex flex-wrap items-center justify-between gap-2">
                        {isFolder && (
                          <button
                            type="button"
                            onClick={() => handleOpenSubfolder(file)}
                            className="px-3 py-1.5 bg-[#173d31] text-[#fffdf8] text-xs font-medium cursor-pointer"
                          >
                            Open Folder
                          </button>
                        )}

                        {isImage && previewUrl && (
                          <button
                            type="button"
                            disabled={savingFileId === file.id}
                            onClick={() => handleApplyImage(file.id)}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#173d31] hover:bg-[#245444] text-[#fffdf8] text-xs font-medium cursor-pointer disabled:opacity-60"
                          >
                            {appliedFileId === file.id ? (
                              <>
                                <Check className="w-3.5 h-3.5" />
                                <span>Saved to Site</span>
                              </>
                            ) : savingFileId === file.id ? (
                              <span>Saving...</span>
                            ) : targetMode === 'editorial' ? (
                              <span>Use on Selected Site Slot</span>
                            ) : (
                              <span>Use on Catalogue Piece</span>
                            )}
                          </button>
                        )}

                        {isReadableDoc && (
                          <button
                            type="button"
                            onClick={() => handleReadDocument(file)}
                            className="px-3 py-1.5 border border-[#173d31] text-[#173d31] text-xs font-medium cursor-pointer"
                          >
                            Read Note
                          </button>
                        )}

                        {file.webViewLink && (
                          <a
                            href={file.webViewLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs text-[#656a63] hover:text-[#173d31] ml-auto"
                          >
                            <span>Drive</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
