import React, { useState } from 'react';
import { X, Check, Save } from 'lucide-react';
import { Toy, ToyCategory, TargetAgeGroup, ToyCondition } from '../types';
import { CATEGORY_LABELS, CONDITION_LABELS, AGE_GROUP_LABELS } from '../data/mockData';
import { useApp } from '../context/AppContext';

interface EditToyModalProps {
  toy: Toy | null;
  onClose: () => void;
}

export const EditToyModal: React.FC<EditToyModalProps> = ({ toy, onClose }) => {
  const { updateToy, currentUser } = useApp();

  const [title, setTitle] = useState(toy?.title || '');
  const [category, setCategory] = useState<ToyCategory>(
    toy?.category || 'Constructors'
  );
  const [targetAge, setTargetAge] = useState<TargetAgeGroup>(
    toy?.target_age_group || '3-5'
  );
  const [condition, setCondition] = useState<ToyCondition>(
    toy?.condition || 'like_new'
  );
  const [defectsDescription, setDefectsDescription] = useState(
    toy?.defects_description || ''
  );

  React.useEffect(() => {
    if (toy) {
      setTitle(toy.title);
      setCategory(toy.category);
      setTargetAge(toy.target_age_group);
      setCondition(toy.condition);
      setDefectsDescription(toy.defects_description || '');
    }
  }, [toy?.id]);

  if (!toy) return null;

  // Ensure only the owner can edit
  if (toy.user_id !== currentUser.id) return null;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    updateToy(toy.id, {
      title,
      category,
      target_age_group: targetAge,
      condition,
      defects_description: defectsDescription,
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-150">
      <div className="bg-[#FBF8F1] rounded-3xl border-2 border-black max-w-lg w-full max-h-[90vh] overflow-y-auto custom-scrollbar shadow-[8px_8px_0px_#000] relative p-5 sm:p-6 space-y-5 animate-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="flex items-center justify-between pb-2 border-b-2 border-black/10">
          <div>
            <span className="text-[10px] font-black uppercase tracking-wider bg-[#F6C12C] text-black px-2.5 py-0.5 rounded-full border border-black inline-block mb-1">
              Іграшка на поличці
            </span>
            <h2 className="text-xl font-black text-black">Змінити параметри</h2>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-white border-2 border-black flex items-center justify-center hover:bg-slate-100 text-black btn-keyboard"
            aria-label="Закрити"
          >
            <X className="w-5 h-5 stroke-[2.5]" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSave} className="space-y-4">
          {/* Photo preview (read only preview) */}
          <div className="flex items-center gap-3 p-3 bg-white rounded-2xl border-2 border-black">
            <img
              src={toy.photos[0]}
              alt={toy.title}
              className="w-16 h-16 rounded-xl object-cover border border-black"
            />
            <div className="text-xs">
              <span className="font-black text-black block line-clamp-1">{toy.title}</span>
              <span className="text-slate-500 font-medium text-[11px]">
                Фотографію зафіксовано в системі
              </span>
            </div>
          </div>

          {/* Title input */}
          <div className="space-y-1">
            <label className="text-xs font-black text-black block">
              Назва іграшки / модель
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              className="w-full px-3.5 py-2.5 rounded-xl border-2 border-black bg-white text-xs font-bold text-black focus:outline-none shadow-[2px_2px_0px_#000]"
            />
          </div>

          {/* Category */}
          <div className="space-y-1">
            <label className="text-xs font-black text-black block">Категорія</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as ToyCategory)}
              className="w-full px-3.5 py-2.5 rounded-xl border-2 border-black bg-white text-xs font-bold text-black focus:outline-none shadow-[2px_2px_0px_#000]"
            >
              {Object.entries(CATEGORY_LABELS).map(([catKey, label]) => (
                <option key={catKey} value={catKey}>
                  {label}
                </option>
              ))}
            </select>
          </div>

          {/* Target Age Group */}
          <div className="space-y-1">
            <label className="text-xs font-black text-black block">
              Вікова група дитини
            </label>
            <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
              {(['0-1', '1-3', '3-5', '6-8', '9-12'] as TargetAgeGroup[]).map((age) => (
                <button
                  type="button"
                  key={age}
                  onClick={() => setTargetAge(age)}
                  className={`py-2 px-1 text-center rounded-xl border-2 border-black text-xs font-black transition-all ${
                    targetAge === age
                      ? 'bg-[#F6C12C] text-black shadow-[2px_2px_0px_#000]'
                      : 'bg-white hover:bg-slate-50 text-slate-700'
                  }`}
                >
                  {AGE_GROUP_LABELS[age]}
                </button>
              ))}
            </div>
          </div>

          {/* Condition */}
          <div className="space-y-1">
            <label className="text-xs font-black text-black block">Стан іграшки</label>
            <div className="space-y-2">
              {(['like_new', 'good', 'acceptable'] as ToyCondition[]).map((cond) => {
                const isSelected = condition === cond;
                return (
                  <button
                    type="button"
                    key={cond}
                    onClick={() => setCondition(cond)}
                    className={`w-full p-2.5 rounded-xl border-2 border-black text-left flex items-start gap-2.5 transition-all ${
                      isSelected
                        ? 'bg-[#DCF3E5] shadow-[2px_2px_0px_#000]'
                        : 'bg-white hover:bg-slate-50'
                    }`}
                  >
                    <div
                      className={`w-4 h-4 mt-0.5 rounded-full border border-black flex items-center justify-center shrink-0 ${
                        isSelected ? 'bg-emerald-600 text-white' : 'bg-white'
                      }`}
                    >
                      {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                    </div>
                    <div>
                      <div className="text-xs font-black text-black">
                        {CONDITION_LABELS[cond].label}
                      </div>
                      <div className="text-[11px] text-slate-600 font-medium">
                        {CONDITION_LABELS[cond].desc}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Defects & Description */}
          <div className="space-y-1">
            <label className="text-xs font-black text-black block">
              Опис, комплектація та особливості
            </label>
            <textarea
              rows={3}
              value={defectsDescription}
              onChange={(e) => setDefectsDescription(e.target.value)}
              placeholder="Опишіть наявність коробки, стан деталей..."
              className="w-full px-3.5 py-2.5 rounded-xl border-2 border-black bg-white text-xs font-bold text-black focus:outline-none shadow-[2px_2px_0px_#000]"
            />
          </div>

          {/* Buttons */}
          <div className="flex items-center gap-3 pt-3 border-t-2 border-black/10">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-3 rounded-xl bg-white hover:bg-slate-50 text-black text-xs font-black btn-keyboard"
            >
              Скасувати
            </button>
            <button
              type="submit"
              className="flex-1 py-3 rounded-xl bg-[#DE3178] hover:bg-[#C92268] text-white text-xs sm:text-sm font-black btn-keyboard flex items-center justify-center gap-2"
            >
              <Save className="w-4 h-4" />
              <span>Зберегти зміни на поличці</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
