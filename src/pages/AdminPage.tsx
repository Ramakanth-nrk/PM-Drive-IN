import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  CheckCircle2,
  Database,
  ImagePlus,
  Plus,
  RefreshCw,
  ShieldCheck,
  Trash2,
  Upload,
  UtensilsCrossed,
} from 'lucide-react';
import { Logo } from '../components/Logo';
import { useSiteData } from '../hooks/useSiteData';
import type { GalleryPhoto, MediaSlotKey, MenuItem } from '../types';

interface SlotDefinition {
  key: MediaSlotKey;
  title: string;
  description: string;
  sectionLabel: string;
}

const MEDIA_SLOTS: SlotDefinition[] = [
  {
    key: 'hero',
    title: 'Hero Background Image',
    description: 'Full-width venue entrance photo displayed in the top Hero banner.',
    sectionLabel: 'Hero Section',
  },
  {
    key: 'boxCricket',
    title: 'Box Cricket Image',
    description: 'Photograph for the Box Cricket card (₹500/hour).',
    sectionLabel: 'Games & Pricing',
  },
  {
    key: 'beachVolleyball',
    title: 'Beach Volleyball Image',
    description: 'Photograph for the Beach Volleyball card (₹500/hour).',
    sectionLabel: 'Games & Pricing',
  },
  {
    key: 'poolTable',
    title: '8 Ball Pool Image',
    description: 'Photograph for the 8 Ball Pool card (₹200/hour).',
    sectionLabel: 'Games & Pricing',
  },
  {
    key: 'foodCourt',
    title: 'Food Court Banner Image',
    description: 'Horizontal food & refreshments banner image.',
    sectionLabel: 'Food Court',
  },
];

const GALLERY_CATEGORIES: GalleryPhoto['category'][] = [
  'Venue',
  'Cricket',
  'Volleyball',
  'Pool',
  'Food Court',
];

/**
 * Future Auth Boundary Hook:
 * Replace this pass-through guard with your authentication check (e.g. JWT/Session/OAuth)
 * when connecting a backend admin authentication provider.
 */
function useAdminAuthBoundary() {
  return {
    isAuthenticated: true,
    mode: 'local-indexeddb' as const,
  };
}

export const AdminPage: React.FC = () => {
  const auth = useAdminAuthBoundary();
  const {
    media,
    customMedia,
    customGalleryPhotos,
    menuItems,
    uploadMediaSlot,
    removeMediaSlot,
    addGalleryPhotos,
    removeGalleryPhoto,
    updateMenuItems,
    resetAllData,
  } = useSiteData();

  const [statusMessage, setStatusMessage] = useState<string>('');
  const [galleryCategory, setGalleryCategory] = useState<GalleryPhoto['category']>('Venue');
  const [busySlot, setBusySlot] = useState<string | null>(null);

  const [newMenuItem, setNewMenuItem] = useState<Omit<MenuItem, 'id'>>({
    name: '',
    category: 'Snacks & Starters',
    description: '',
    price: '',
    available: true,
  });

  const galleryInputRef = useRef<HTMLInputElement | null>(null);

  const notify = (msg: string) => {
    setStatusMessage(msg);
    setTimeout(() => {
      setStatusMessage((curr) => (curr === msg ? '' : curr));
    }, 3500);
  };

  const handleSlotUpload = async (key: MediaSlotKey, file?: File) => {
    if (!file) return;
    try {
      setBusySlot(key);
      await uploadMediaSlot(key, file);
      notify(`Updated ${key} image. Live landing page updated automatically.`);
    } catch {
      notify('Could not process image. Please try another file.');
    } finally {
      setBusySlot(null);
    }
  };

  const handleSlotDelete = async (key: MediaSlotKey) => {
    setBusySlot(key);
    await removeMediaSlot(key);
    setBusySlot(null);
    notify('Custom image removed. Reverted to default placeholder.');
  };

  const handleGalleryUpload = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    try {
      setBusySlot('gallery');
      await addGalleryPhotos(Array.from(files), galleryCategory);
      notify(`Added ${files.length} item(s) to ${galleryCategory} gallery.`);
      if (galleryInputRef.current) {
        galleryInputRef.current.value = '';
      }
    } catch {
      notify('Failed to upload gallery media.');
    } finally {
      setBusySlot(null);
    }
  };

  const handleAddMenuItem = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMenuItem.name.trim()) return;

    const created: MenuItem = {
      id: `menu-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      name: newMenuItem.name.trim(),
      category: newMenuItem.category.trim() || 'Food Court',
      description: newMenuItem.description.trim(),
      price: newMenuItem.price.trim() || 'Ask at Counter',
      available: newMenuItem.available,
      isPlaceholder: false,
    };

    const nextItems = [...menuItems.filter((m) => !m.isPlaceholder), created];
    await updateMenuItems(nextItems);
    setNewMenuItem({
      name: '',
      category: newMenuItem.category,
      description: '',
      price: '',
      available: true,
    });
    notify(`Added "${created.name}" to Food Court menu.`);
  };

  const handleMenuFieldChange = async (
    id: string,
    patch: Partial<MenuItem>
  ) => {
    const next = menuItems.map((item) =>
      item.id === id ? { ...item, ...patch, isPlaceholder: false } : item
    );
    await updateMenuItems(next);
  };

  const handleDeleteMenuItem = async (id: string) => {
    const next = menuItems.filter((item) => item.id !== id);
    await updateMenuItems(next);
    notify('Menu item removed.');
  };

  if (!auth.isAuthenticated) {
    return null;
  }

  return (
    <div className="min-h-screen bg-[#090B0D] text-white pb-16">
      {/* Admin Top Bar */}
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#090B0D]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1320px] flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <Logo size="sm" />
            <span className="rounded-full border border-[#FF8A00]/40 bg-[#FF8A00]/15 px-3 py-1 text-xs font-bold text-[#FFB347]">
              Admin Media &amp; Menu Studio
            </span>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={async () => {
                if (
                  window.confirm(
                    'Reset all custom uploaded images, gallery items, and menu edits back to defaults?'
                  )
                ) {
                  await resetAllData();
                  notify('Reset all media and menu items to defaults.');
                }
              }}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-[#151719] px-3.5 py-2 text-xs font-semibold text-[#B0B0B0] hover:border-red-500/50 hover:text-red-300 transition-colors cursor-pointer"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              <span>Reset All</span>
            </button>

            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#FF8A00] to-[#FFB347] px-4 py-2 text-xs font-bold text-[#090B0D] hover:brightness-110 transition-all"
            >
              <ArrowLeft className="h-3.5 w-3.5 stroke-[2.5]" />
              <span>View Live Site</span>
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 pt-8 space-y-10">
        {/* Status Toast */}
        {statusMessage && (
          <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 rounded-xl border border-emerald-500/40 bg-[#151719] px-4 py-3 text-sm font-medium text-emerald-300 shadow-2xl">
            <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
            <span>{statusMessage}</span>
          </div>
        )}

        {/* Architecture & Storage Notice */}
        <section className="rounded-2xl border border-white/10 bg-[#151719] p-5 sm:p-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-start gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FF8A00]/15 text-[#FF8A00] border border-[#FF8A00]/30">
                <Database className="h-5 w-5" />
              </div>
              <div>
                <h1 className="font-display text-lg sm:text-xl font-bold text-white">
                  PM Drive-In Media &amp; Food Court Manager
                </h1>
                <p className="mt-1 text-xs sm:text-sm text-[#B0B0B0]">
                  Images and menu updates are saved locally in IndexedDB and immediately reflect on the public landing page.
                </p>
              </div>
            </div>

            <div className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-[#090B0D] px-3.5 py-2 text-xs text-[#B0B0B0]">
              <ShieldCheck className="h-4 w-4 text-[#FFB347]" />
              <span>Storage Adapter Ready for Future Auth &amp; Cloud Backend</span>
            </div>
          </div>
        </section>

        {/* 1. Primary Section Images (Hero, Games, Food Court) */}
        <section className="space-y-4">
          <div>
            <p className="text-[11px] font-bold tracking-[0.22em] text-[#FF8A00] uppercase">
              SECTION PHOTOGRAPHY
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold text-white">
              Hero, Games &amp; Food Court Images
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {MEDIA_SLOTS.map((slot) => {
              const hasCustom = Boolean(customMedia[slot.key]);
              const isBusy = busySlot === slot.key;

              return (
                <div
                  key={slot.key}
                  className="flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#151719]"
                >
                  {/* Preview */}
                  <div className="relative aspect-[16/9] bg-[#090B0D] overflow-hidden">
                    <img
                      src={media[slot.key]}
                      alt={slot.title}
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute left-3 top-3 flex items-center gap-2">
                      <span className="rounded-full bg-black/75 backdrop-blur-sm border border-white/10 px-2.5 py-1 text-[10px] font-semibold text-white">
                        {slot.sectionLabel}
                      </span>
                      {hasCustom ? (
                        <span className="rounded-full bg-[#FF8A00] px-2.5 py-1 text-[10px] font-bold text-[#090B0D]">
                          Custom Upload
                        </span>
                      ) : (
                        <span className="rounded-full bg-black/75 border border-white/10 px-2.5 py-1 text-[10px] font-medium text-[#B0B0B0]">
                          Default Placeholder
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Details & Controls */}
                  <div className="flex flex-1 flex-col justify-between p-4 space-y-4">
                    <div>
                      <h3 className="font-display text-base font-bold text-white">
                        {slot.title}
                      </h3>
                      <p className="mt-1 text-xs text-[#B0B0B0]">{slot.description}</p>
                    </div>

                    <div className="flex items-center gap-2.5">
                      <label className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#FF8A00] to-[#FFB347] px-3.5 py-2.5 text-xs font-bold text-[#090B0D] hover:brightness-110 transition-all cursor-pointer">
                        <Upload className="h-3.5 w-3.5 stroke-[2.4]" />
                        <span>{isBusy ? 'Processing...' : hasCustom ? 'Replace Image' : 'Upload Image'}</span>
                        <input
                          type="file"
                          accept="image/*"
                          className="sr-only"
                          disabled={isBusy}
                          onChange={(e) => {
                            const file = e.target.files?.[0];
                            handleSlotUpload(slot.key, file);
                            e.target.value = '';
                          }}
                        />
                      </label>

                      {hasCustom && (
                        <button
                          type="button"
                          onClick={() => handleSlotDelete(slot.key)}
                          disabled={isBusy}
                          title="Delete custom image and revert to placeholder"
                          className="inline-flex items-center justify-center rounded-xl border border-red-500/30 bg-red-500/10 px-3 py-2.5 text-xs font-semibold text-red-300 hover:bg-red-500/20 transition-colors cursor-pointer"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* 2. Gallery Multi-Image Upload & Management */}
        <section className="rounded-2xl border border-white/10 bg-[#151719] p-6 space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <p className="text-[11px] font-bold tracking-[0.22em] text-[#FF8A00] uppercase">
                GALLERY MANAGER
              </p>
              <h2 className="mt-1 font-display text-2xl font-bold text-white">
                Gallery Multi-Image &amp; Video Upload
              </h2>
              <p className="mt-1 text-xs sm:text-sm text-[#B0B0B0]">
                Upload multiple photos or videos at once for Venue, Cricket, Volleyball, Pool, or Food Court.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <select
                value={galleryCategory}
                onChange={(e) =>
                  setGalleryCategory(e.target.value as GalleryPhoto['category'])
                }
                aria-label="Gallery upload category"
                className="rounded-xl border border-white/15 bg-[#090B0D] px-3.5 py-2.5 text-xs font-semibold text-white focus:border-[#FF8A00] focus:outline-none"
              >
                {GALLERY_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    Category: {cat}
                  </option>
                ))}
              </select>

              <label className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#FF8A00] to-[#FFB347] px-4 py-2.5 text-xs font-bold text-[#090B0D] hover:brightness-110 transition-all cursor-pointer">
                <ImagePlus className="h-4 w-4 stroke-[2.4]" />
                <span>{busySlot === 'gallery' ? 'Uploading...' : 'Upload Photos & Videos'}</span>
                <input
                  ref={galleryInputRef}
                  type="file"
                  accept="image/*,video/*"
                  multiple
                  className="sr-only"
                  onChange={(e) => handleGalleryUpload(e.target.files)}
                />
              </label>
            </div>
          </div>

          {customGalleryPhotos.length === 0 ? (
            <div className="rounded-xl border border-dashed border-white/15 bg-[#090B0D]/60 p-8 text-center">
              <p className="text-sm font-medium text-white">
                No custom gallery photos uploaded yet.
              </p>
              <p className="mt-1 text-xs text-[#B0B0B0]">
                The landing page gallery currently displays the synced section images and venue placeholders. Upload custom photos above to feature them first.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {customGalleryPhotos.map((photo) => (
                <div
                  key={photo.id}
                  className="group overflow-hidden rounded-xl border border-white/10 bg-[#090B0D]"
                >
                  <div className="relative aspect-[16/10] overflow-hidden">
                    {photo.mediaType === 'video' ? (
                      <video
                        src={photo.src}
                        muted
                        playsInline
                        preload="metadata"
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <img
                        src={photo.src}
                        alt={photo.title}
                        className="h-full w-full object-cover"
                      />
                    )}
                    <span className="absolute left-2.5 top-2.5 rounded-full bg-black/75 px-2.5 py-0.5 text-[10px] font-semibold text-[#FFB347]">
                      {photo.mediaType === 'video' ? `${photo.category} • Video` : photo.category}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2 p-3">
                    <p className="truncate text-xs font-medium text-white">
                      {photo.title}
                    </p>
                    <button
                      type="button"
                      onClick={() => removeGalleryPhoto(photo.id)}
                      className="rounded-lg border border-red-500/30 bg-red-500/10 p-1.5 text-red-300 hover:bg-red-500/20 transition-colors cursor-pointer"
                      aria-label={`Delete ${photo.title}`}
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* 3. Food Court Menu Management */}
        <section className="rounded-2xl border border-white/10 bg-[#151719] p-6 space-y-6">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FF8A00]/15 text-[#FF8A00] border border-[#FF8A00]/30">
              <UtensilsCrossed className="h-5 w-5" />
            </div>
            <div>
              <p className="text-[11px] font-bold tracking-[0.22em] text-[#FF8A00] uppercase">
                FOOD COURT MENU
              </p>
              <h2 className="mt-0.5 font-display text-2xl font-bold text-white">
                Manage Food Court Menu Items
              </h2>
              <p className="mt-1 text-xs sm:text-sm text-[#B0B0B0]">
                Add, edit, toggle availability, or delete Food Court menu items. Changes immediately update the &ldquo;View Menu&rdquo; modal on the landing page.
              </p>
            </div>
          </div>

          {/* Add New Item Form */}
          <form
            onSubmit={handleAddMenuItem}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 rounded-xl border border-white/10 bg-[#090B0D] p-4"
          >
            <input
              type="text"
              required
              placeholder="Item Name (e.g. Classic Burger)"
              value={newMenuItem.name}
              onChange={(e) => setNewMenuItem({ ...newMenuItem, name: e.target.value })}
              className="lg:col-span-3 rounded-lg border border-white/10 bg-[#151719] px-3 py-2 text-xs text-white placeholder-[#6B7280] focus:border-[#FF8A00] focus:outline-none"
            />
            <input
              type="text"
              placeholder="Category (e.g. Snacks & Starters)"
              value={newMenuItem.category}
              onChange={(e) => setNewMenuItem({ ...newMenuItem, category: e.target.value })}
              className="lg:col-span-2 rounded-lg border border-white/10 bg-[#151719] px-3 py-2 text-xs text-white placeholder-[#6B7280] focus:border-[#FF8A00] focus:outline-none"
            />
            <input
              type="text"
              placeholder="Short description"
              value={newMenuItem.description}
              onChange={(e) => setNewMenuItem({ ...newMenuItem, description: e.target.value })}
              className="lg:col-span-4 rounded-lg border border-white/10 bg-[#151719] px-3 py-2 text-xs text-white placeholder-[#6B7280] focus:border-[#FF8A00] focus:outline-none"
            />
            <input
              type="text"
              placeholder="Price (e.g. ₹120)"
              value={newMenuItem.price}
              onChange={(e) => setNewMenuItem({ ...newMenuItem, price: e.target.value })}
              className="lg:col-span-1 rounded-lg border border-white/10 bg-[#151719] px-3 py-2 text-xs text-white placeholder-[#6B7280] focus:border-[#FF8A00] focus:outline-none"
            />
            <button
              type="submit"
              className="lg:col-span-2 inline-flex items-center justify-center gap-1.5 rounded-lg bg-gradient-to-r from-[#FF8A00] to-[#FFB347] px-3 py-2 text-xs font-bold text-[#090B0D] hover:brightness-110 cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5 stroke-[2.5]" />
              <span>Add Item</span>
            </button>
          </form>

          {/* Existing Items List */}
          <div className="space-y-3">
            {menuItems.map((item) => (
              <div
                key={item.id}
                className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center rounded-xl border border-white/10 bg-[#090B0D]/80 p-3.5"
              >
                <input
                  type="text"
                  value={item.name}
                  onChange={(e) => handleMenuFieldChange(item.id, { name: e.target.value })}
                  aria-label="Menu item name"
                  className="md:col-span-3 rounded-lg border border-white/10 bg-[#151719] px-3 py-2 text-xs font-semibold text-white focus:border-[#FF8A00] focus:outline-none"
                />
                <input
                  type="text"
                  value={item.category}
                  onChange={(e) => handleMenuFieldChange(item.id, { category: e.target.value })}
                  aria-label="Menu item category"
                  className="md:col-span-2 rounded-lg border border-white/10 bg-[#151719] px-3 py-2 text-xs text-[#FFB347] focus:border-[#FF8A00] focus:outline-none"
                />
                <input
                  type="text"
                  value={item.description}
                  onChange={(e) =>
                    handleMenuFieldChange(item.id, { description: e.target.value })
                  }
                  aria-label="Menu item description"
                  className="md:col-span-4 rounded-lg border border-white/10 bg-[#151719] px-3 py-2 text-xs text-[#B0B0B0] focus:border-[#FF8A00] focus:outline-none"
                />
                <input
                  type="text"
                  value={item.price}
                  onChange={(e) => handleMenuFieldChange(item.id, { price: e.target.value })}
                  aria-label="Menu item price"
                  className="md:col-span-1 rounded-lg border border-white/10 bg-[#151719] px-3 py-2 text-xs font-semibold text-white focus:border-[#FF8A00] focus:outline-none"
                />
                <div className="md:col-span-2 flex items-center justify-end gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      handleMenuFieldChange(item.id, { available: !item.available })
                    }
                    className={`rounded-lg px-2.5 py-1.5 text-[11px] font-semibold transition-colors cursor-pointer ${
                      item.available
                        ? 'border border-emerald-500/40 bg-emerald-500/15 text-emerald-300'
                        : 'border border-white/10 bg-[#151719] text-[#B0B0B0]'
                    }`}
                  >
                    {item.available ? 'Available' : 'Hidden'}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeleteMenuItem(item.id)}
                    aria-label={`Delete ${item.name}`}
                    className="rounded-lg border border-red-500/30 bg-red-500/10 p-2 text-red-300 hover:bg-red-500/20 transition-colors cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
};
