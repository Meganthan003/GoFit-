import React, { useEffect, useRef, useState } from 'react';

const weeklyBars = [72, 58, 84, 91, 76, 88, 96];

const ProgressPage = () => {
  const fileInputRef = useRef(null);
  const [photos, setPhotos] = useState(() => {
    const stored = localStorage.getItem('fitlyProgressPhotos');
    return stored ? JSON.parse(stored) : [];
  });

  useEffect(() => {
    localStorage.setItem('fitlyProgressPhotos', JSON.stringify(photos));
  }, [photos]);

  const handleUpload = (event) => {
    const file = event.target.files?.[0];
    if (!file || !file.type.startsWith('image/')) return;

    const reader = new FileReader();
    reader.onload = () => {
      const newPhoto = {
        id: Date.now(),
        label: `Photo ${photos.length + 1}`,
        src: reader.result,
      };
      setPhotos((prev) => [newPhoto, ...prev]);
    };
    reader.readAsDataURL(file);
    event.target.value = '';
  };

  return (
    <div className="min-h-screen bg-slate-950 px-4 pb-24 pt-6 text-white">
      <div className="mx-auto max-w-6xl space-y-6">
        <section className="rounded-3xl border border-slate-800 bg-slate-900 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-400">Consistency</p>
              <h2 className="mt-1 text-3xl font-semibold">87%</h2>
            </div>
            <div className="rounded-2xl bg-emerald-500/10 px-4 py-2 text-sm text-emerald-300">+12% this month</div>
          </div>

          <div className="mt-6 flex h-56 items-end gap-3">
            {weeklyBars.map((value, index) => (
              <div key={index} className="flex flex-1 flex-col items-center gap-2">
                <div className="w-full rounded-t-2xl bg-gradient-to-t from-emerald-500 to-cyan-400" style={{ height: `${value}%` }} />
                <span className="text-xs text-slate-400">S{index + 1}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-3xl border border-slate-800 bg-slate-900 p-5">
            <p className="text-sm text-slate-400">Weight</p>
            <p className="mt-2 text-3xl font-semibold">68.4 kg</p>
            <p className="mt-1 text-sm text-emerald-400">-1.8 kg</p>
          </div>
          <div className="rounded-3xl border border-slate-800 bg-slate-900 p-5">
            <p className="text-sm text-slate-400">BMI</p>
            <p className="mt-2 text-3xl font-semibold">22.1</p>
            <p className="mt-1 text-sm text-slate-400">Healthy range</p>
          </div>
          <div className="rounded-3xl border border-slate-800 bg-slate-900 p-5">
            <p className="text-sm text-slate-400">Calories burned</p>
            <p className="mt-2 text-3xl font-semibold">3,240</p>
            <p className="mt-1 text-sm text-cyan-400">This week</p>
          </div>
        </section>

        <section className="rounded-3xl border border-slate-800 bg-slate-900 p-5">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold">Photo progress</h3>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="rounded-2xl bg-cyan-500 px-4 py-2 text-sm font-semibold text-slate-950"
            >
              Upload photo
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleUpload}
            />
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            {photos.length > 0 ? (
              photos.map((photo) => (
                <div key={photo.id} className="rounded-2xl bg-slate-950 p-3 text-center">
                  <img src={photo.src} alt={photo.label} className="h-32 w-full rounded-2xl object-cover" />
                  <p className="mt-2 text-sm text-slate-300">{photo.label}</p>
                </div>
              ))
            ) : (
              <div className="col-span-full rounded-2xl border border-dashed border-slate-700 bg-slate-950 p-6 text-center text-sm text-slate-400">
                No photos uploaded yet.
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
};

export default ProgressPage;
