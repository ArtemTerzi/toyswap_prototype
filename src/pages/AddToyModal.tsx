import React, { useState, useRef } from 'react';
import { useApp } from '../context/AppContext';
import {
  Camera,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Package,
  Check,
  UploadCloud,
  ImagePlus,
  Trash2,
  Star,
  Plus,
  ChevronLeft,
  ChevronRight,
  X,
} from 'lucide-react';
import { ToyCategory, TargetAgeGroup, ToyCondition } from '../types';
import { CATEGORY_LABELS, CONDITION_LABELS } from '../data/mockData';
import carcassonneGame from '../assets/images/carcassonne_game_1790189255537.jpg';
import legoDuploZoo from '../assets/images/lego_duplo_zoo_1790189233414.jpg';
import woodenBusyboard from '../assets/images/wooden_busyboard_1790189245463.jpg';

export const AddToyModal: React.FC = () => {
  const { addToy, setActiveScreen } = useApp();

  const [step, setStep] = useState<number>(1);

  // Smooth scroll to top when wizard step changes
  React.useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
  }, [step]);

  const [title, setTitle] = useState<string>(
    'Дерев’яна залізниця Hape з паровозиком'
  );
  const [category, setCategory] = useState<ToyCategory>('Vehicles & Transport');
  const [targetAge, setTargetAge] = useState<TargetAgeGroup>('3-5');
  const [condition, setCondition] = useState<ToyCondition>('like_new');
  const [defects, setDefects] = useState<string>(
    'Повний комплект рейок, екологічна деревина, без пошкоджень.'
  );
  const [isCleanConfirmed, setIsCleanConfirmed] = useState<boolean>(true);

  const SAMPLE_PHOTOS = [
    {
      url: legoDuploZoo,
      label: 'Конструктор',
    },
    {
      url: woodenBusyboard,
      label: 'Монтессорі',
    },
    {
      url: carcassonneGame,
      label: 'Настільна гра',
    },
  ];

  const [photos, setPhotos] = useState<string[]>([SAMPLE_PHOTOS[0].url]);
  const [activePhotoIndex, setActivePhotoIndex] = useState<number>(0);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFiles = (fileList: FileList | File[]) => {
    setUploadError(null);
    const files = Array.from(fileList);
    const imageFiles = files.filter(f => f.type.startsWith('image/'));

    if (imageFiles.length === 0) {
      setUploadError('Будь ласка, оберіть графічні файли (JPG, PNG, WebP тощо)');
      return;
    }

    const MAX_PHOTOS = 6;
    // Check if currently holding only a single preset sample
    const isSingleSample =
      photos.length === 1 && SAMPLE_PHOTOS.some(s => s.url === photos[0]);

    const basePhotos = isSingleSample ? [] : photos;

    if (basePhotos.length >= MAX_PHOTOS) {
      setUploadError(`Максимально дозволено завантажити до ${MAX_PHOTOS} фото.`);
      return;
    }

    const availableSlots = MAX_PHOTOS - basePhotos.length;
    const filesToProcess = imageFiles.slice(0, availableSlots);

    if (imageFiles.length > availableSlots) {
      setUploadError(
        `Завантажено перші ${availableSlots} фото. Ліміт — ${MAX_PHOTOS} фото.`
      );
    }

    const readers = filesToProcess.map(
      file =>
        new Promise<string>((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => {
            if (typeof reader.result === 'string') {
              resolve(reader.result);
            } else {
              reject(new Error('Не вдалося прочитати файл'));
            }
          };
          reader.onerror = () => reject(new Error('Помилка завантаження'));
          reader.readAsDataURL(file);
        })
    );

    Promise.all(readers)
      .then(newImages => {
        setPhotos(prev => {
          const cleanPrev = isSingleSample ? [] : prev;
          const combined = [...cleanPrev, ...newImages];
          setActivePhotoIndex(cleanPrev.length);
          return combined;
        });
      })
      .catch(() => {
        setUploadError('Помилка під час зчитування фото. Спробуйте ще раз.');
      });
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      handleFiles(e.target.files);
      // Reset input value so same files can be re-selected if removed
      e.target.value = '';
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFiles(e.dataTransfer.files);
    }
  };

  const removePhoto = (indexToRemove: number, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setPhotos(prev => {
      const filtered = prev.filter((_, idx) => idx !== indexToRemove);
      if (filtered.length === 0) {
        // Fallback to initial sample if user removes all
        setActivePhotoIndex(0);
        return [SAMPLE_PHOTOS[0].url];
      }
      setActivePhotoIndex(curr => {
        if (curr >= filtered.length) return filtered.length - 1;
        if (curr === indexToRemove) return Math.max(0, curr - 1);
        if (curr > indexToRemove) return curr - 1;
        return curr;
      });
      return filtered;
    });
  };

  const setAsCoverPhoto = (index: number, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (index === 0) return;
    setPhotos(prev => {
      const copy = [...prev];
      const [item] = copy.splice(index, 1);
      copy.unshift(item);
      return copy;
    });
    setActivePhotoIndex(0);
  };

  const handleSampleClick = (sampleUrl: string) => {
    setPhotos([sampleUrl]);
    setActivePhotoIndex(0);
    setUploadError(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isCleanConfirmed || photos.length === 0) return;

    const result = addToy({
      title,
      category,
      target_age_group: targetAge,
      condition,
      defects_description: defects,
      photoUrl: photos[0],
      photos,
    });

    if (result.newMatch) {
      setActiveScreen('matches');
    } else {
      setActiveScreen('landing');
    }
  };

  return (
    <div className="py-6 sm:py-10 max-w-xl mx-auto space-y-6">
      {/* Wizard Header */}
      <div className="text-center space-y-2">
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#F6C12C] border-2 border-black text-black text-xs font-black shadow-[2px_2px_0px_#000]">
          КРОК {step} З 3 • ДОДАТИ ІГРАШКУ
        </div>
        <h1 className="text-3xl font-black text-black tracking-tight">
          Опублікувати іграшку для обміну
        </h1>
        <p className="text-xs text-slate-700 font-medium max-w-sm mx-auto">
          Опублікуйте те, з чого дитина виросла, щоб отримати потрібну іграшку
          взамін.
        </p>

        {/* Step Progress Bar */}
        <div className="flex items-center justify-center gap-2 pt-2">
          {[1, 2, 3].map(s => (
            <div
              key={s}
              className={`h-2.5 rounded-full border-2 border-black transition-all ${
                step >= s ? 'w-12 bg-[#DE3178]' : 'w-6 bg-white'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Main Container */}
      <div className="bg-white rounded-3xl border-2 border-black p-6 sm:p-7 shadow-[6px_6px_0px_#000]">
        {step === 1 && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-black text-black flex items-center gap-2">
                <Camera className="w-5 h-5 text-[#DE3178] stroke-[2.5]" />
                <span>1. Фотографії іграшки</span>
              </h2>
              <span className="text-[11px] font-black px-2.5 py-0.5 rounded-full bg-[#DCF3E5] border border-black text-emerald-900">
                {photos.length} / 6 фото
              </span>
            </div>

            {/* Hidden native multiple file input */}
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              multiple
              onChange={handleFileInputChange}
              className="hidden"
            />

            {/* Drag & Drop Upload Dropzone Area */}
            <div
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              className={`border-2 border-dashed rounded-2xl p-5 text-center cursor-pointer transition-all flex flex-col items-center justify-center gap-2 group ${
                isDragging
                  ? 'border-[#DE3178] bg-[#FEE2EE] scale-[1.01]'
                  : 'border-black/50 bg-[#FBF8F1] hover:border-black hover:bg-[#FEE2EE]/40'
              }`}
            >
              <div className="w-12 h-12 rounded-2xl bg-white border-2 border-black flex items-center justify-center shadow-[2px_2px_0px_#000] group-hover:scale-105 transition-transform text-[#DE3178]">
                <ImagePlus className="w-6 h-6 stroke-[2.5]" />
              </div>
              <div className="space-y-0.5">
                <p className="text-xs sm:text-sm font-black text-black">
                  Натисніть або перетягніть власні фото сюди
                </p>
                <p className="text-[11px] font-medium text-slate-600">
                  Можна обрати одне або декілька зображень (JPG, PNG, WebP)
                </p>
              </div>
              <div className="mt-1">
                <button
                  type="button"
                  onClick={e => {
                    e.stopPropagation();
                    fileInputRef.current?.click();
                  }}
                  className="px-4 py-2 rounded-xl bg-white border-2 border-black text-black text-xs font-black hover:bg-slate-50 shadow-[2px_2px_0px_#000] btn-keyboard inline-flex items-center gap-2"
                >
                  <UploadCloud className="w-4 h-4 text-[#DE3178] stroke-[2.5]" />
                  <span>Обрати фото з пристрою</span>
                </button>
              </div>
            </div>

            {uploadError && (
              <div className="p-3 rounded-xl bg-amber-50 border-2 border-amber-500 text-amber-950 text-xs font-bold flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-amber-700 shrink-0" />
                <span>{uploadError}</span>
              </div>
            )}

            {/* Selected Main Photo Preview */}
            <div className="space-y-2">
              <div className="aspect-[4/3] rounded-2xl border-2 border-black bg-slate-100 overflow-hidden relative shadow-[3px_3px_0px_#000] group">
                <img
                  src={photos[activePhotoIndex] || photos[0]}
                  alt="Попередній перегляд"
                  className="w-full h-full object-cover"
                />

                {/* Top status badges */}
                <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5">
                  <span className="bg-black/85 text-white text-[10px] font-black px-2.5 py-1 rounded-lg backdrop-blur-xs">
                    {activePhotoIndex + 1} з {photos.length}
                  </span>
                  {activePhotoIndex === 0 ? (
                    <span className="bg-[#F6C12C] text-black text-[10px] font-black px-2.5 py-1 rounded-lg border border-black shadow-xs flex items-center gap-1">
                      <Star className="w-3 h-3 fill-black text-black" />
                      <span>Обкладинка</span>
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setAsCoverPhoto(activePhotoIndex)}
                      className="bg-white hover:bg-slate-100 text-black text-[10px] font-black px-2 py-1 rounded-lg border border-black shadow-xs flex items-center gap-1 btn-keyboard"
                      title="Зробити це фото головним (обкладинкою)"
                    >
                      <Star className="w-3 h-3 text-[#DE3178]" />
                      <span>Зробити головним</span>
                    </button>
                  )}
                </div>

                {/* Remove button */}
                <div className="absolute top-2.5 right-2.5">
                  <button
                    type="button"
                    onClick={() => removePhoto(activePhotoIndex)}
                    className="w-8 h-8 rounded-full bg-white/95 hover:bg-rose-50 border-2 border-black flex items-center justify-center text-rose-600 shadow-[1px_1px_0px_#000] btn-keyboard"
                    title="Видалити це фото"
                  >
                    <Trash2 className="w-4 h-4 stroke-[2.5]" />
                  </button>
                </div>

                {/* Prev / Next buttons on main preview if multiple photos */}
                {photos.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setActivePhotoIndex(prev =>
                          prev > 0 ? prev - 1 : photos.length - 1
                        )
                      }
                      className="absolute left-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/90 hover:bg-white border-2 border-black flex items-center justify-center text-black shadow-[2px_2px_0px_#000] btn-keyboard"
                      aria-label="Попереднє фото"
                    >
                      <ChevronLeft className="w-4 h-4 stroke-[3]" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setActivePhotoIndex(prev =>
                          prev < photos.length - 1 ? prev + 1 : 0
                        )
                      }
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/90 hover:bg-white border-2 border-black flex items-center justify-center text-black shadow-[2px_2px_0px_#000] btn-keyboard"
                      aria-label="Наступне фото"
                    >
                      <ChevronRight className="w-4 h-4 stroke-[3]" />
                    </button>
                  </>
                )}
              </div>

              {/* Photos Thumbnail Strip */}
              <div>
                <div className="flex items-center justify-between text-[11px] font-black text-black mb-1.5 px-0.5">
                  <span>Вкладені фотографії ({photos.length}):</span>
                  {photos.length < 6 && (
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="text-[#DE3178] hover:underline inline-flex items-center gap-1 font-black cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5 stroke-[3]" />
                      <span>Додати ще фото</span>
                    </button>
                  )}
                </div>

                <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
                  {photos.map((p, idx) => {
                    const isSelected = activePhotoIndex === idx;
                    const isCover = idx === 0;
                    return (
                      <div
                        key={idx}
                        onClick={() => setActivePhotoIndex(idx)}
                        className={`group/thumb relative shrink-0 w-16 h-16 rounded-xl border-2 overflow-hidden cursor-pointer transition-all ${
                          isSelected
                            ? 'border-black ring-2 ring-[#DE3178] shadow-[2px_2px_0px_#000] scale-105'
                            : 'border-black/50 opacity-75 hover:opacity-100 hover:border-black'
                        }`}
                      >
                        <img
                          src={p}
                          alt={`Фото ${idx + 1}`}
                          className="w-full h-full object-cover"
                        />
                        {isCover && (
                          <div className="absolute top-0.5 left-0.5 bg-[#F6C12C] text-black rounded-full p-0.5 border border-black shadow-xs">
                            <Star className="w-2.5 h-2.5 fill-black" />
                          </div>
                        )}
                        <button
                          type="button"
                          onClick={e => removePhoto(idx, e)}
                          className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-white border border-black flex items-center justify-center text-rose-600 opacity-90 hover:opacity-100 hover:bg-rose-100 shadow-xs"
                          title="Видалити"
                        >
                          <X className="w-3 h-3 stroke-[3]" />
                        </button>
                      </div>
                    );
                  })}

                  {/* Add more button thumbnail */}
                  {photos.length < 6 && (
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="shrink-0 w-16 h-16 rounded-xl border-2 border-dashed border-black/60 hover:border-black bg-white hover:bg-pink-50 flex flex-col items-center justify-center text-slate-700 hover:text-[#DE3178] transition-all"
                      title="Додати ще одне або кілька фото"
                    >
                      <Plus className="w-5 h-5 stroke-[2.5]" />
                      <span className="text-[9px] font-black">Додати</span>
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Quick Demo Samples */}
            <div className="pt-1 border-t border-black/10">
              <span className="text-[11px] font-black text-slate-700 block mb-1.5">
                Або скористайтеся готовим зразком для тесту:
              </span>
              <div className="grid grid-cols-3 gap-2">
                {SAMPLE_PHOTOS.map((p, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleSampleClick(p.url)}
                    className="p-1.5 rounded-xl border-2 border-black text-left transition-all bg-white hover:bg-[#FEE2EE]/60 active:scale-95 shadow-[1px_1px_0px_#000]"
                  >
                    <img
                      src={p.url}
                      alt={p.label}
                      className="w-full h-11 object-cover rounded-lg border border-black mb-1"
                    />
                    <span className="text-[10px] font-black text-black block truncate">
                      {p.label}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => setStep(2)}
              disabled={photos.length === 0}
              className="w-full py-3.5 rounded-xl bg-[#DE3178] hover:bg-[#C92268] disabled:opacity-50 text-white text-xs font-black btn-keyboard flex items-center justify-center gap-2 mt-2"
            >
              <span>Далі: Назва та вік</span>
              <ArrowRight className="w-4 h-4 stroke-[3]" />
            </button>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4">
            <h2 className="text-base font-black text-black flex items-center gap-2">
              <Package className="w-5 h-5 text-[#DE3178] stroke-[2.5]" />
              <span>2. Назва, категорія та вік</span>
            </h2>

            <div>
              <label className="text-xs font-black text-black block mb-1">
                Назва іграшки
              </label>
              <input
                type="text"
                value={title}
                onChange={e => setTitle(e.target.value)}
                placeholder="напр. Конструктор LEGO або Дерев’яний сортер"
                className="w-full px-4 py-2.5 rounded-xl border-2 border-black text-xs font-bold text-black focus:outline-none bg-white shadow-[2px_2px_0px_#000]"
                required
              />
            </div>

            <div>
              <label className="text-xs font-black text-black block mb-1">
                Категорія
              </label>
              <select
                value={category}
                onChange={e => setCategory(e.target.value as ToyCategory)}
                className="w-full px-4 py-2.5 rounded-xl border-2 border-black text-xs font-bold text-black focus:outline-none bg-white shadow-[2px_2px_0px_#000]"
              >
                {Object.entries(CATEGORY_LABELS).map(([key, label]) => (
                  <option key={key} value={key}>
                    {label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-xs font-black text-black block mb-1.5">
                Цільовий вік дитини
              </label>
              <div className="grid grid-cols-5 gap-1.5">
                {(['0-1', '1-3', '3-5', '6-8', '9-12'] as TargetAgeGroup[]).map(
                  age => (
                    <button
                      key={age}
                      type="button"
                      onClick={() => setTargetAge(age)}
                      className={`py-2 text-xs font-black rounded-xl border-2 border-black transition-all ${
                        targetAge === age
                          ? 'bg-[#F6C12C] text-black shadow-[2px_2px_0px_#000]'
                          : 'bg-white text-black hover:bg-slate-50'
                      }`}
                    >
                      {age} р.
                    </button>
                  )
                )}
              </div>
            </div>

            <div className="flex gap-3 pt-2">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="py-3 px-5 rounded-xl text-xs font-black text-black bg-white hover:bg-slate-50 btn-keyboard"
              >
                Назад
              </button>
              <button
                type="button"
                onClick={() => setStep(3)}
                className="flex-1 py-3 rounded-xl bg-[#DE3178] hover:bg-[#C92268] text-white text-xs font-black btn-keyboard flex items-center justify-center gap-2"
              >
                <span>Далі: Стан і публікація</span>
                <ArrowRight className="w-4 h-4 stroke-[3]" />
              </button>
            </div>
          </div>
        )}

        {step === 3 && (
          <form onSubmit={handleSubmit} className="space-y-4">
            <h2 className="text-base font-black text-black flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-[#DE3178] stroke-[2.5]" />
              <span>3. Стан та безпека</span>
            </h2>

            {/* Condition Radio Options */}
            <div className="space-y-2">
              <label className="text-xs font-black text-black block">
                Стан іграшки
              </label>
              {(Object.keys(CONDITION_LABELS) as ToyCondition[]).map(
                condKey => {
                  const info = CONDITION_LABELS[condKey];
                  const isSelected = condition === condKey;
                  return (
                    <label
                      key={condKey}
                      className={`flex items-start gap-3 p-3 rounded-2xl border-2 border-black cursor-pointer transition-all ${
                        isSelected
                          ? 'bg-[#FEE2EE] shadow-[3px_3px_0px_#000]'
                          : 'bg-white hover:bg-slate-50'
                      }`}
                    >
                      <input
                        type="radio"
                        name="condition"
                        checked={isSelected}
                        onChange={() => setCondition(condKey)}
                        className="mt-0.5 text-[#DE3178] focus:ring-0"
                      />
                      <div>
                        <div className="text-xs font-black text-black">
                          {info.label}
                        </div>
                        <div className="text-[11px] font-medium text-slate-600">
                          {info.desc}
                        </div>
                      </div>
                    </label>
                  );
                }
              )}
            </div>

            <div>
              <label className="text-xs font-black text-black block mb-1">
                Опис стану / комплектності
              </label>
              <textarea
                value={defects}
                onChange={e => setDefects(e.target.value)}
                rows={2}
                className="w-full px-4 py-2 rounded-xl border-2 border-black text-xs font-bold text-black focus:outline-none bg-white shadow-[2px_2px_0px_#000]"
                placeholder="Опишіть особливості..."
              />
            </div>

            {/* Safety Confirmation Checkbox */}
            <label className="flex items-start gap-2.5 p-3.5 rounded-2xl bg-[#DCF3E5] border-2 border-black cursor-pointer shadow-[2px_2px_0px_#000]">
              <input
                type="checkbox"
                checked={isCleanConfirmed}
                onChange={e => setIsCleanConfirmed(e.target.checked)}
                className="mt-0.5 rounded text-emerald-800 focus:ring-0"
                required
              />
              <span className="text-xs text-black font-bold leading-snug">
                Підтверджую, що іграшка чиста, у справному стані та не має
                небезпечних елементів.
              </span>
            </label>

            <div className="flex gap-3 pt-2">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="py-3 px-5 rounded-xl text-xs font-black text-black bg-white hover:bg-slate-50 btn-keyboard"
              >
                Назад
              </button>
              <button
                type="submit"
                disabled={!isCleanConfirmed}
                className="flex-1 py-3 rounded-xl bg-[#DE3178] hover:bg-[#C92268] disabled:opacity-50 text-white text-xs font-black btn-keyboard flex items-center justify-center gap-2"
              >
                <Check className="w-4 h-4 stroke-[3]" />
                <span>Опублікувати на поличку</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
