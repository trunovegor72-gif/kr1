import { useEffect, useState } from 'react';

export default function ProductModal({ open, mode, initial, onClose, onSubmit }) {
  const [form, setForm] = useState({ name: '', category: '', description: '', price: '', stock: '' });

  useEffect(() => {
    if (!open) return;
    setForm({
      name: initial?.name ?? '',
      category: initial?.category ?? '',
      description: initial?.description ?? '',
      price: initial?.price != null ? String(initial.price) : '',
      stock: initial?.stock != null ? String(initial.stock) : '',
    });
  }, [open, initial]);

  if (!open) return null;

  const change = (field) => (e) => setForm(f => ({ ...f, [field]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.category.trim()) {
      alert('Заполните название и категорию');
      return;
    }
    onSubmit({
      id: initial?.id,
      name: form.name.trim(),
      category: form.category.trim(),
      description: form.description.trim(),
      price: Number(form.price) || 0,
      stock: Number(form.stock) || 0,
    });
  };

  return (
    <div className="backdrop" onMouseDown={onClose}>
      <div className="modal" onMouseDown={(e) => e.stopPropagation()}>
        <div className="modal__header">
          <h2 className="modal__title">{mode === 'edit' ? 'Редактирование товара' : 'Новый товар'}</h2>
          <button className="iconBtn" onClick={onClose}>✕</button>
        </div>
        <form className="form" onSubmit={submit}>
          <label className="label">Название
            <input className="input" value={form.name} onChange={change('name')} autoFocus />
          </label>
          <label className="label">Категория
            <input className="input" value={form.category} onChange={change('category')} />
          </label>
          <label className="label">Описание
            <textarea className="input" rows="3" value={form.description} onChange={change('description')} />
          </label>
          <div className="form__row">
            <label className="label">Цена ₽
              <input className="input" type="number" value={form.price} onChange={change('price')} />
            </label>
            <label className="label">На складе
              <input className="input" type="number" value={form.stock} onChange={change('stock')} />
            </label>
          </div>
          <div className="modal__footer">
            <button type="button" className="btn" onClick={onClose}>Отмена</button>
            <button type="submit" className="btn btn--primary">
              {mode === 'edit' ? 'Сохранить' : 'Создать'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
