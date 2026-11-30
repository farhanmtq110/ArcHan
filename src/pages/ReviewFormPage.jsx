import { useState } from 'react';
import { useArcHan } from '../context/ArcHanContext';

export default function ReviewFormPage() {
  const { userReviews, addReview } = useArcHan();

  const [formData, setFormData] = useState({
    title: '',
    rating: '',
    reviewer: '',
    notes: '',
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const nextErrors = {};

    if (!formData.title.trim()) {
      nextErrors.title = 'Judul film wajib diisi.';
    } else if (formData.title.trim().length < 2) {
      nextErrors.title = 'Judul film minimal 2 karakter.';
    }

    const score = Number(formData.rating);
    if (!formData.rating) {
      nextErrors.rating = 'Rating wajib diisi.';
    } else if (Number.isNaN(score) || score < 1 || score > 10) {
      nextErrors.rating = 'Rating harus berupa angka antara 1 sampai 10.';
    }

    if (!formData.reviewer.trim()) {
      nextErrors.reviewer = 'Nama pengulas wajib diisi.';
    } else if (formData.reviewer.trim().length < 3) {
      nextErrors.reviewer = 'Nama pengulas minimal 3 karakter.';
    }

    if (!formData.notes.trim()) {
      nextErrors.notes = 'Catatan ulasan wajib diisi.';
    } else if (formData.notes.trim().length < 15) {
      nextErrors.notes = 'Catatan ulasan minimal 15 karakter.';
    }

    return nextErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    setSubmitted(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    addReview({
      title: formData.title.trim(),
      rating: Number(formData.rating),
      reviewer: formData.reviewer.trim(),
      notes: formData.notes.trim(),
    });

    setFormData({ title: '', rating: '', reviewer: '', notes: '' });
    setErrors({});
    setSubmitted(true);
  };

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      <section className="space-y-5 rounded-3xl border border-[#362822] bg-[#362822]/35 p-6 lg:col-span-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C28D39]">
            Personal Archive
          </p>
          <h1 className="mt-1 text-2xl font-bold text-[#EFE5D2]">
            Tambah Catatan &amp; Ulasan Film
          </h1>
        </div>

        {submitted && (
          <div className="rounded-xl border border-[#C28D39]/50 bg-[#0D0D0D] px-4 py-3 text-xs text-[#C28D39]">
            Catatan film berhasil ditambahkan ke daftar lokal ArcHan.
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <div>
            <label htmlFor="title" className="block text-xs font-semibold text-[#EFE5D2]/85">
              Judul Film / Serial *
            </label>
            <input
              id="title"
              name="title"
              type="text"
              value={formData.title}
              onChange={handleChange}
              placeholder="Contoh: Severance"
              className="mt-1.5 w-full rounded-xl border border-[#362822] bg-[#0D0D0D] px-4 py-2.5 text-sm text-[#EFE5D2] outline-none focus:border-[#C28D39]"
            />
            {errors.title && <p className="mt-1 text-xs text-[#ff6b78]">{errors.title}</p>}
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="rating" className="block text-xs font-semibold text-[#EFE5D2]/85">
                Skor Rating (1 - 10) *
              </label>
              <input
                id="rating"
                name="rating"
                type="number"
                min="1"
                max="10"
                step="0.1"
                value={formData.rating}
                onChange={handleChange}
                placeholder="9.0"
                className="mt-1.5 w-full rounded-xl border border-[#362822] bg-[#0D0D0D] px-4 py-2.5 text-sm text-[#EFE5D2] outline-none focus:border-[#C28D39]"
              />
              {errors.rating && <p className="mt-1 text-xs text-[#ff6b78]">{errors.rating}</p>}
            </div>

            <div>
              <label htmlFor="reviewer" className="block text-xs font-semibold text-[#EFE5D2]/85">
                Nama Pengulas *
              </label>
              <input
                id="reviewer"
                name="reviewer"
                type="text"
                value={formData.reviewer}
                onChange={handleChange}
                placeholder="Nama kamu"
                className="mt-1.5 w-full rounded-xl border border-[#362822] bg-[#0D0D0D] px-4 py-2.5 text-sm text-[#EFE5D2] outline-none focus:border-[#C28D39]"
              />
              {errors.reviewer && (
                <p className="mt-1 text-xs text-[#ff6b78]">{errors.reviewer}</p>
              )}
            </div>
          </div>

          <div>
            <label htmlFor="notes" className="block text-xs font-semibold text-[#EFE5D2]/85">
              Catatan / Ulasan Singkat (min. 15 karakter) *
            </label>
            <textarea
              id="notes"
              name="notes"
              rows="4"
              value={formData.notes}
              onChange={handleChange}
              placeholder="Tulis kesan terhadap alur cerita, sinematografi, atau akting..."
              className="mt-1.5 w-full rounded-xl border border-[#362822] bg-[#0D0D0D] px-4 py-2.5 text-sm text-[#EFE5D2] outline-none focus:border-[#C28D39]"
            />
            {errors.notes && <p className="mt-1 text-xs text-[#ff6b78]">{errors.notes}</p>}
          </div>

          <button
            type="submit"
            className="w-full rounded-xl bg-[#710912] py-3 text-sm font-semibold text-[#EFE5D2] transition hover:bg-[#8c0d18]"
          >
            Simpan Ulasan
          </button>
        </form>
      </section>

      <section className="space-y-4 lg:col-span-6">
        <h2 className="text-xl font-bold text-[#EFE5D2]">
          Daftar Ulasan Tersimpan ({userReviews.length})
        </h2>

        {userReviews.length === 0 ? (
          <div className="rounded-2xl border border-[#362822] bg-[#362822]/25 p-8 text-center text-sm text-[#EFE5D2]/60">
            Belum ada catatan ulasan yang ditambahkan. Isi formulir di samping untuk menambahkan.
          </div>
        ) : (
          <div className="space-y-3">
            {userReviews.map((item) => (
              <article
                key={item.id}
                className="rounded-2xl border border-[#362822] bg-[#362822]/40 p-5"
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-bold text-[#EFE5D2]">{item.title}</h3>
                  <span className="rounded-md bg-[#0D0D0D] px-2.5 py-1 text-xs font-bold text-[#C28D39]">
                    ★ {item.rating}/10
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[#EFE5D2]/80">{item.notes}</p>
                <p className="mt-3 text-xs text-[#EFE5D2]/50">Ditulis oleh {item.reviewer}</p>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}