'use client';

import { useRef, useState } from 'react';
import { Upload, X, FileImage, FileVideo } from 'lucide-react';

const ACCEPTED = 'image/jpeg,image/png,image/webp,image/gif,application/pdf,video/mp4';
const MAX_SIZE = 5 * 1024 * 1024;
const MAX_FILES = 5;

export default function FileUpload({ files, onChange, error }) {
  const inputRef = useRef(null);
  const [localError, setLocalError] = useState('');

  const handleFiles = (e) => {
    const selected = Array.from(e.target.files || []);
    setLocalError('');

    const valid = [];
    for (const file of selected) {
      if (file.size > MAX_SIZE) {
        setLocalError(`${file.name} exceeds the 5MB limit.`);
        continue;
      }
      if (files.length + valid.length >= MAX_FILES) {
        setLocalError(`Maximum ${MAX_FILES} files allowed.`);
        break;
      }
      valid.push(file);
    }

    const toBase64 = (file) =>
      new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result.split(',')[1]);
        reader.onerror = reject;
        reader.readAsDataURL(file);
      });

    Promise.all(
      valid.map(async (file) => ({
        filename: file.name,
        mimetype: file.type,
        size: file.size,
        data: await toBase64(file),
      }))
    ).then((encoded) => onChange([...files, ...encoded]));

    e.target.value = '';
  };

  const remove = (index) => onChange(files.filter((_, i) => i !== index));

  return (
    <div>
      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        className="flex w-full items-center justify-center gap-2 border border-dashed border-champagne/60 bg-beige/40 px-6 py-8 text-sm text-charcoal/70 transition-colors hover:border-champagne hover:bg-beige/70"
      >
        <Upload className="h-4 w-4 text-champagne" />
        Upload reference images or videos (optional, max 5MB each)
      </button>
      <input
        ref={inputRef}
        type="file"
        accept={ACCEPTED}
        multiple
        onChange={handleFiles}
        className="hidden"
      />
      {(error || localError) && (
        <p className="mt-2 text-xs text-red-600">{error || localError}</p>
      )}
      {files.length > 0 && (
        <ul className="mt-3 space-y-2">
          {files.map((f, i) => (
            <li
              key={i}
              className="flex items-center gap-3 border border-beige bg-paper px-4 py-2.5 text-sm"
            >
              {f.mimetype.startsWith('video/') ? (
                <FileVideo className="h-4 w-4 text-burgundy" />
              ) : (
                <FileImage className="h-4 w-4 text-burgundy" />
              )}
              <span className="flex-1 truncate text-charcoal/80">{f.filename}</span>
              <button
                type="button"
                onClick={() => remove(i)}
                aria-label={`Remove ${f.filename}`}
                className="text-charcoal/40 hover:text-burgundy"
              >
                <X className="h-4 w-4" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
